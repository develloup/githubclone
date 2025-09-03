import { RepositoryIssueUser, RepositoryIssueLabel, RepositoryMilestone, ProjectItem } from "./typesIssue";
import { PageInfoNext } from "./typesPageInfo";

type RepositoryPullRequestsInfo = {
    repository: {
        pullRequests: {
            pageInfo: PageInfoNext;
            nodes: RepositoryPullRequest[];
        };
    };
}


type RepositoryPullRequest = {
    number: number;
    title: string;
    createdAt: string;
    mergedAt?: string | null;
    isDraft: boolean;
    state: "OPEN" | "CLOSED" | "MERGED";
    author?: RepositoryIssueUser;
    reviews: RepositoryPullRequestReviewSummary;
    reviewRequests: RepositoryPullRequestReviewSummary;
    assignees: {
        nodes: RepositoryIssueUser;
    };
    milestone?: RepositoryMilestone;
    labels: {
        nodes: RepositoryIssueLabel[];
    };
    projectItems: {
        nodes: ProjectItem[];
    };
};


type RepositoryPullRequestReviewSummary = {
        totalCount: number;
}


type OAuthRepositoryPullRequestsInfoData = {
    data: RepositoryPullRequestsInfo;
}

export type { OAuthRepositoryPullRequestsInfoData, RepositoryPullRequestsInfo, RepositoryPullRequest, RepositoryPullRequestReviewSummary };