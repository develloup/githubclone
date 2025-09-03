package github

import "githubclone-backend/api/common"

type RepositoryIssues struct {
	Data struct {
		Repository struct {
			Issues struct {
				PageInfo common.PageInfo       `json:"pageInfo"`
				Nodes    []RepositoryIssueNode `json:"nodes"`
			} `json:"issues"`
		} `json:"repository"`
	} `json:"data"`
}

type RepositoryIssueNode struct {
	Number       int                    `json:"number"`
	Title        string                 `json:"title"`
	CreatedAt    string                 `json:"createdAt"` // ISO8601 timestamp
	State        string                 `json:"state"`
	Author       *RepositoryUser        `json:"author"`
	Assignees    RepositoryAssignees    `json:"assignees"`
	Milestone    *RepositoryMilestone   `json:"milestone"`
	Labels       RepositoryLabels       `json:"labels"`
	ProjectItems RepositoryProjectItems `json:"projectItems"`
}

type RepositoryUser struct {
	Login string `json:"login"`
}

type RepositoryAssignees struct {
	Nodes []RepositoryUser `json:"nodes"`
}

type RepositoryLabels struct {
	Nodes []RepositoryLabel `json:"nodes"`
}

type RepositoryLabel struct {
	Name string `json:"name"`
}

type RepositoryMilestone struct {
	Title string `json:"title"`
}

type RepositoryProjectItems struct {
	Nodes []RepositoryProjectItem `json:"nodes"`
}

type RepositoryProjectItem struct {
	Project RepositoryProject `json:"project"`
}

type RepositoryProject struct {
	Title string `json:"title"`
}

var GithubRepositoryIssuesQuery = `query GetRepositoryIssues(
  $owner: String!,
  $name: String!,
  $cursor: String
) {
  repository(owner: $owner, name: $name) {
    issues(first: 24, after: $cursor, orderBy: {field: CREATED_AT, direction: DESC}) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      nodes {
        number
        title
        createdAt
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
        state
      }
    }
  }
}`
