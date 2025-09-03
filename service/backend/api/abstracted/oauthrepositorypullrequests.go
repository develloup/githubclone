package abstracted

import (
	"githubclone-backend/api/github"
	"githubclone-backend/cachable"

	"github.com/gin-gonic/gin"
)

func GetOAuthRepositoryPullRequests(c *gin.Context) {
	islog := true
	facade := c.MustGet("cacheFacade").(*cachable.CacheFacade)
	provider := c.Query("provider")
	owner := c.Query("owner")
	repo := c.Query("name")

	validParams := map[string]interface{}{
		"owner":  owner,
		"name":   repo,
		"cursor": "",
	}
	// cacheKey := fmt.Sprintf("issues:%s:%s:%s", provider, owner, repo)

	GetOAuthCommonProvider(
		c,
		provider,
		github.GithubRepositoryPullRequestsQuery,
		validParams,
		facade.GitHubRepositoryIssues,
		"",
		islog,
	)
}
