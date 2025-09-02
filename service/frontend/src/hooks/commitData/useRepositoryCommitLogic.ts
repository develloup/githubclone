import { useRepository } from "../repositoryData/useRepository";
import { useRepositoryCommits } from "./useRepositoryCommits";

type RepositoryLogicConfig = {
    provider: string;
    username: string;
    reponame: string;
    expression?: string;
};

export function useRepositoryCommitsLogic({
    provider,
    username,
    reponame,
    expression
}: RepositoryLogicConfig) {
    const { data: repository, isLoading: loadingRepo, error: errorRepo } =
        useRepository(provider, username, reponame);

    const commit = expression ?? repository?.data?.repository?.defaultBranchRef?.name;

    console.log("expression = ", expression);
    console.log("commit     = ", commit);

    const { data: repositoryCommits, isLoading: loadingCommits } =
        useRepositoryCommits(provider, username, reponame, commit ?? "");

    return {
        repositoryCommits,
        loadingRepo,
        errorRepo,
        loadingCommits,
    };
}
