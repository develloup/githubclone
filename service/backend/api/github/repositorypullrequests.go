package github

import "githubclone-backend/api/common"

type RepositoryPullRequests struct {
	Data struct {
		Repository struct {
			PullRequests struct {
				PageInfo common.PageInfoNext     `json:"pageInfo"`
				Nodes    []RepositoryPullRequest `json:"nodes"`
			} `json:"pullRequests"`
		} `json:"repository"`
	} `json:"data"`
}

type RepositoryPullRequest struct {
	Number         int                    `json:"number"`
	Title          string                 `json:"title"`
	CreatedAt      string                 `json:"createdAt"` // ISO8601 timestamp
	MergedAt       *string                `json:"mergedAt"`  // nullable
	IsDraft        bool                   `json:"isDraft"`
	State          string                 `json:"state"` // OPEN, CLOSED, MERGED
	ReviewRequests ReviewCount            `json:"reviewRequests"`
	Reviews        ReviewCount            `json:"reviews"`
	Author         *RepositoryUser        `json:"author"`
	Assignees      RepositoryAssignees    `json:"assignees"`
	Milestone      *RepositoryMilestone   `json:"milestone"`
	Labels         RepositoryLabels       `json:"labels"`
	ProjectItems   RepositoryProjectItems `json:"projectItems"`
}

type ReviewCount struct {
	TotalCount int `json:"totalCount"`
}

var GithubRepositoryPullRequestsQuery = `
query GetRepositoryPullRequests()
  $owner: String!,
  $name: String!,
  $cursor: String
) {
  repository(owner: $owner, name: $name) {
    pullRequests(first: 20, after: $cursor, orderBy: {field: CREATED_AT, direction: DESC}) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        number
        title
        createdAt
        mergedAt
        isDraft
        state
        reviewRequests(first: 10) {
          totalCount
        }
        reviews(first: 1) {
          totalCount
        }
        author {
          login
        }
        assignees(first: 10) {
          nodes {
            login
          }
        }
        milestone {
          title
        }
        labels(first: 10) {
          nodes {
            name
          }
        }
        projectItems(first: 10) {
          nodes {
            project {
              title
            }
          }
        }
      }
    }
  }
}`
