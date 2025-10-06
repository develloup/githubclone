package github

type RepositoryCommits struct {
	Data struct {
		Repository struct {
			Ref struct {
				Target struct {
					History struct {
						PageInfo struct {
							HasNextPage     bool   `json:"hasNextPage"`
							HasPreviousPage bool   `json:"hasPreviousPage"`
							StartCursor     string `json:"startCursor"`
							EndCursor       string `json:"endCursor"`
						} `json:"pageInfo"`
						Edges []struct {
							Node struct {
								CommittedDate   string `json:"committedDate"`
								MessageHeadline string `json:"messageHeadline"`
								OID             string `json:"oid"`
								Author          struct {
									Name  string `json:"name"`
									Email string `json:"email"`
									Date  string `json:"date"`
								} `json:"author"`
								CheckSuites struct {
									Nodes []struct {
										CheckRuns struct {
											Nodes []struct {
												Conclusion string `json:"conclusion"`
											} `json:"nodes"`
										} `json:"checkRuns"`
									} `json:"nodes"`
								} `json:"checkSuites"`
							} `json:"node"`
						} `json:"edges"`
					} `json:"history"`
				} `json:"target"`
			} `json:"ref"`
		} `json:"repository"`
	} `json:"data"`
}

var GithubRepositoryCommitsQuery string = `query GetRepositoryCommits(
  $owner: String!,
  $name: String!,
  $branch: String!,
  $pageSize: Int!,
  $cursor: String
) {
  repository(owner: $owner, name: $name) {
    ref(qualifiedName: $branch) {
      target {
        ... on Commit {
          history(first: $pageSize, after: $cursor) {
            pageInfo {
              hasNextPage
              hasPreviousPage
              startCursor
              endCursor
            }
            edges {
              node {
                committedDate
                messageHeadline
                oid
                author {
                  name
                  email
                  date
                }
                checkSuites(first: 1) {
                  nodes {
                    checkRuns(first: 100) {
                      nodes {
                        conclusion
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
`
