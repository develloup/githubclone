package github

import (
	"githubclone-backend/api/common"
)

type CompareResponse struct {
	AheadBy  int `json:"ahead_by"`
	BehindBy int `json:"behind_by"`
}

type RepositoryBranchProtectionRule struct {
	Pattern                      string `json:"pattern"`
	RequiresApprovingReviews     bool   `json:"requiresApprovingReviews"`
	RequiredApprovingReviewCount int    `json:"requiredApprovingReviewCount"`
	IsAdminEnforced              bool   `json:"isAdminEnforced"`
}

type RepositoryBranchCheckSuitesInfoNode struct {
	Status     string `json:"status"`
	Conclusion string `json:"conclusion"`
}

type RepositoryBranchCheckSuitesInfo struct {
	Nodes []RepositoryBranchCheckSuitesInfoNode `json:"nodes"`
}

type RepositoryBranchInfoNode struct {
	Name   string `json:"name"`
	Target struct {
		CommittedDate          string                          `json:"committedDate"`
		CheckSuites            RepositoryBranchCheckSuitesInfo `json:"checkSuites"`
		AssociatedPullRequests struct {
			TotalCount int `json:"totalCount"`
		} `json:"associatedPullRequests"`
	} `json:"target"`
}

type RepositoryBranchInfo struct {
	Data struct {
		Repository struct {
			Refs struct {
				PageInfo common.PageInfoNext        `json:"pageInfo"`
				Nodes    []RepositoryBranchInfoNode `json:"nodes"`
			} `json:"refs"`
			BranchProtectionRules struct {
				Nodes []RepositoryBranchProtectionRule `json:"nodes"`
			} `json:"branchProtectionRules"`
		} `json:"repository"`
	} `json:"data"`
}
