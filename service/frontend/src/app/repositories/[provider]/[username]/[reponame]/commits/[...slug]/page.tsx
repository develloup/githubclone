"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import React from "react";
import { BrowseIcon, CommitIcon, CopyIcon } from "@/components/Icons";
import { useParams, usePathname } from "next/navigation";
import { getParentPath } from "@/lib/utils";
import { useRepositoryCommitsLogic } from "@/hooks/commitData/useRepositoryCommitLogic";

type Commit = {
    message: string;
    status: "Verified" | "Partially verified";
    sha: string;
};

type CommitGroup = {
    date: string;
    commits: Commit[];
};

const mockData: CommitGroup[] = [
    {
        date: "Aug 29, 2025",
        commits: Array.from({ length: 13 }, (_, i) => ({
            message: `Commit message ${i + 1}`,
            status: i % 2 === 0 ? "Verified" : "Partially verified",
            sha: Math.random().toString(36).substring(2, 9),
        })),
    },
    {
        date: "Aug 27, 2025",
        commits: Array.from({ length: 3 }, (_, i) => ({
            message: `Commit message ${i + 1}`,
            status: i % 2 === 0 ? "Verified" : "Partially verified",
            sha: Math.random().toString(36).substring(2, 9),
        })),
    },
    {
        date: "Aug 27, 2024",
        commits: Array.from({ length: 10 }, (_, i) => ({
            message: `Commit message ${i + 1}`,
            status: i % 2 === 0 ? "Verified" : "Partially verified",
            sha: Math.random().toString(36).substring(2, 9),
        })),
    },
];

export default function CommitPage() {
    const currentPath = usePathname(); // dynamisch ableitbar
    const basePath = getParentPath(currentPath);
    const { provider, username, reponame } = useParams() as {
        provider: string;
        username: string;
        reponame: string;
    };

    const params = useParams();
    const slug = params.slug;
    const expression = Array.isArray(slug) ? slug.join('/') : slug ?? ''

    const {
        repositoryCommits,
        loadingRepo,
        errorRepo,
        loadingCommits
    } = useRepositoryCommitsLogic({
        provider,
        username,
        reponame,
        expression,
    })

    console.log("slug              = ", slug);
    console.log("repositoryCommits = ", repositoryCommits)


    return (
        <div className="max-w-[1540px] mx-auto px-4 py-6 space-y-6 mt-12">
            {/* Title */}
            <div className="flex justify-between items-center">
                <h1 className="text-lg md:text-xl font-semibold tracking-tight text-foreground">
                    Commits
                </h1>
            </div>

            <Separator />

            {/* Filter Buttons */}
            <div className="flex justify-between items-center">
                <Button variant="outline">main</Button>
                <div className="flex space-x-2">
                    <Button variant="outline">All Users</Button>
                    <Button variant="outline">All Time</Button>
                </div>
            </div>

            {/* Commit Groups */}
            {mockData.map((group, groupIndex) => (
                <div key={groupIndex} className="flex space-x-4">
                    {/* Left: Icon + Vertical Line */}
                    <div className="flex flex-col items-center pt-1">
                        <CommitIcon className="w-5 h-5 text-muted-foreground" />
                        <div className="flex-grow w-px bg-border mt-2" />
                    </div>

                    {/* Right: Header + Commit Table */}
                    <div className="flex-1">
                        {/* Header */}
                        <div className="mb-2">
                            <span className="text-sm text-muted-foreground font-medium">Commits on {group.date}</span>
                        </div>

                        {/* Table */}
                        <div className="border rounded-md overflow-hidden">
                            {group.commits.map((commit, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between px-4 py-3 border-b last:border-none"
                                >
                                    <div className="flex-1 text-base font-medium text-foreground pr-4">
                                        {commit.message}
                                    </div>
                                    <div className="w-[135px] flex justify-center">
                                        <Badge variant={commit.status === "Verified" ? "default" : "secondary"}>
                                            {commit.status}
                                        </Badge>
                                    </div>
                                    <div className="w-[70px] text-xs font-mono text-muted-foreground text-center">
                                        {commit.sha}
                                    </div>
                                    <div className="flex space-x-2">
                                        <Button variant="ghost" size="icon">
                                            <CopyIcon className="w-4 h-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon">
                                            <BrowseIcon className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            ))}
        </div>
    );
}
