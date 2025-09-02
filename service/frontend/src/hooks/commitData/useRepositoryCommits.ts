import { fetchWithAuth } from "@/lib/fetchWithAuth";
import { OAuthRepositoryCommitsInfoData } from "@/types/typesCommit";
import { useQuery } from "@tanstack/react-query";


type ProviderRepositoryCommitsMap = Record<string, OAuthRepositoryCommitsInfoData>;


export function useRepositoryCommits(
    provider: string,
    owner: string,
    name: string,
    commitpath: string
) {
    return useQuery({
        queryKey: ["repositorycommits", provider, owner, name, commitpath],
        queryFn: async () => {
            const res = await fetchWithAuth(
                `/api/oauth/repositorycommits?provider=${provider}&owner=${encodeURIComponent(
                    owner
                )}&name=${encodeURIComponent(name)}&expression=${encodeURIComponent(
                    commitpath
                )}`,
                { credentials: "include" }
            );

            const raw = await res.text();
            // console.log("Raw data from backend (Repositorycommits):", raw)
            if (!res.ok) throw new Error(`Error during the loading of commits: ${raw}`);

            const parsed: ProviderRepositoryCommitsMap = JSON.parse(raw);
            const commitData = parsed[provider];

            if (!commitData)
                throw new Error(`Not found any commits for provider ${provider}`);

            return commitData;
        },
        enabled: commitpath !== "",
        staleTime: 1000 * 60 * 10,
        retry: 1,
    });
}