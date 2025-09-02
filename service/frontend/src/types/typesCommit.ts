import { PageInfo } from "./typesPageInfo";


type RepositoryCommitsInfo = {
    repository: {
        ref: {
            target: {
                history: {
                    pageInfo: PageInfo
                    edges: RepositoryCommitEdge[]
                }
            }
        }
    }
}


type RepositoryCommitEdge = {
    node: RepositoryCommitNode
}

type RepositoryCommitNode = {
    committedDate: string
    messageHeadline: string
    oid: string
    author: {
        name: string
        email: string
        date: string
    }
    checkSuites: {
        nodes: RepositoryCheckSuiteStatus[]
    }
}

type RepositoryCheckSuiteStatus = {
    checkRuns: {
        nodes: RepositoryCheckRunConclusion[]
    }
}

type RepositoryCheckRunConclusion = {
    conclusion: string // e.g. "SUCCESS", "FAILURE", "SKIPPED"
}


type OAuthRepositoryCommitsInfoData = {
    data: RepositoryCommitsInfo;
}


type ForkComparison = {
    ahead_by: number
    behind_by: number
    status: "ahead" | "behind" | "identical" | "diverged"
    source: string
    target: string
    merge_base_sha?: string
}


export type { OAuthRepositoryCommitsInfoData, RepositoryCommitsInfo, RepositoryCommitEdge, RepositoryCommitNode, RepositoryCheckSuiteStatus, RepositoryCheckRunConclusion, ForkComparison };
