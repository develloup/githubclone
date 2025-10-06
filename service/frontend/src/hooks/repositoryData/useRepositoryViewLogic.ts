import { useMemo } from "react";
import { decodeBase64, parseGitmodules } from "@/lib/utils";
import { useRepository } from "./useRepository";
import { useRepositoryContents } from "./useRepositoryContent";
import { useContributors } from "./useContributors";
import { useBranchCommits } from "./useBranchCommits";
import { useGitmodules } from "./useGitmodules";
import { useCommitCompare } from "../commitData/useCommitCompare";
import { useRepositoryCommitLoader } from "./useRepositoryCommitLoader";

type RepositoryLogicConfig = {
    provider: string;
    username: string;
    reponame: string;
    expression?: string;
};

export function useRepositoryViewLogic({
    provider,
    username,
    reponame,
    expression = undefined
}: RepositoryLogicConfig) {
    const { data: repository, isLoading: loadingRepo, error: errorRepo } =
        useRepository(provider, username, reponame);

    // console.log("useRepositoryViewLogic");
    // console.log("repository = ", repository);
    // console.log("isloading  = ", loadingRepo);
    // console.log("errorRepo  = ", errorRepo);

    const commitpath =
        expression ?? repository?.data?.repository?.defaultBranchRef?.name;
    // console.log("expression = ", expression);
    // console.log("commitpath = ", commitpath);
    // console.log("defbranch  = ", repository?.data?.repository?.defaultBranchRef?.name);

    const { data: repositoryContent, isLoading: loadingContent } =
        useRepositoryContents(provider, username, reponame, commitpath);

    const { data: contributors, isLoading: loadingContributors } =
        useContributors(provider, username, reponame, !!commitpath);

    const { data: branchCommits, isLoading: loadingCommits } =
        useBranchCommits(provider, username, reponame, commitpath, !!commitpath);

    const hasGitmodules = repositoryContent?.data?.repository?.object?.entries?.some(
        (e) => e.name === ".gitmodules"
    );

    const { data: gitmodulesRaw } = useGitmodules(
        provider,
        username,
        reponame,
        commitpath,
        hasGitmodules
    );

    const hasFork = !!(repository?.data?.repository?.isFork &&
        repository?.data.repository?.parent);

    const [parentOwner, parentRepo] =
        repository?.data?.repository?.parent?.nameWithOwner?.split("/") ?? ["", ""];

    const parentBranch =
        repository?.data?.repository?.parent?.defaultBranchRef?.name ?? "";

    const { data: forkContent } = useCommitCompare(
        provider,
        parentOwner,
        parentRepo,
        parentBranch,
        username,
        reponame,
        commitpath ?? "",
        hasFork
    );

    const submodules = useMemo(() => {
        if (!gitmodulesRaw) return {};
        try {
            const decoded = decodeBase64(gitmodulesRaw);
            return parseGitmodules(decoded);
        } catch (err) {
            console.warn("Error parsing .gitmodules:", err);
            return {};
        }
    }, [gitmodulesRaw]);

    const initialEntries = useMemo(() => {
        return repositoryContent?.data?.repository?.object?.entries ?? [];
    }, [repositoryContent]);

    const {
        entries,
        isLoading: isEnriching,
        hasIncomplete,
    } = useRepositoryCommitLoader(
        provider,
        username,
        reponame,
        commitpath!,
        initialEntries,
        40
    );

    const path = repositoryContent?.data?.repository?.path;
    const branch = repositoryContent?.data?.repository?.commit;

    // console.log("content = ", repositoryContent)
    // console.log("path    =", path)
    // console.log("branch  = ", branch)

    return {
        initialEntries,
        branch,
        path,
        loadingRepo,
        errorRepo,
        loadingContent,
        loadingContributors,
        loadingCommits,
        repository,
        repositoryContent,
        contributors,
        branchCommits,
        forkContent,
        submodules,
        entries,
        isEnriching,
        hasIncomplete,
        hasFork,
        parentOwner,
        parentRepo,
        parentBranch,
    };
}
