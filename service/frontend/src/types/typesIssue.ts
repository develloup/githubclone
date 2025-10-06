import { PageInfo } from "./typesPageInfo";

type RepositoryIssuesInfo = {
    repository: {
        issues: {
            pageInfo: PageInfo;
            nodes: RepositoryIssueNode[];
        };
    };
}

type RepositoryIssueNode = {
    number: number;
    title: string;
    createdAt: string; // ISO8601 string
    state: "OPEN" | "CLOSED";
    author?: RepositoryIssueUser;
    assignees: {
        nodes: RepositoryIssueUser[];
    };
    milestone?: RepositoryMilestone;
    labels: {
        nodes: RepositoryIssueLabel[];
    };
    projectItems: {
        nodes: ProjectItem[];
    };
}

type RepositoryIssueUser = {
    login: string;
}

type RepositoryIssueLabel = {
    name: string;
}

type ProjectItem = {
    project: {
        title: string;
    };
}

type RepositoryMilestone = {
    title: string;
}

type OAuthRepositoryIssuesInfoData = {
    data: RepositoryIssuesInfo;
}

export type { OAuthRepositoryIssuesInfoData, RepositoryIssuesInfo, RepositoryIssueNode, RepositoryIssueUser, RepositoryIssueLabel, RepositoryMilestone, ProjectItem, };