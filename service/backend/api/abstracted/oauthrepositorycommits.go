package abstracted

import (
	"githubclone-backend/api/github"
	"githubclone-backend/cachable"

	"github.com/gin-gonic/gin"
)

func GetOAuthRepositoryCommits(c *gin.Context) {
	islog := true
	facade := c.MustGet("cacheFacade").(*cachable.CacheFacade)
	provider := c.Query("provider")
	owner := c.Query("owner")
	repo := c.Query("name")
	expression := c.Query("expression")

	validParams := map[string]interface{}{
		"owner":    owner,
		"name":     repo,
		"branch":   expression,
		"pageSize": 35,
	}
	// cacheKey := fmt.Sprintf("commits:%s:%s:%s", provider, owner, repo)

	GetOAuthCommonProvider(
		c,
		provider,
		github.GithubRepositoryCommitsQuery,
		validParams,
		facade.GitHubRepositoryCommits,
		"",
		islog,
	)
}
