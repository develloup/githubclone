"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { EllipsisIcon, FileIcon, FolderCommitIcon, FolderIcon, PanelLeftCloseIcon, PanelRightCloseIcon } from "@/components/Icons";
import { useRepositoryViewLogic } from "@/hooks/repositoryData/useRepositoryViewLogic";
import { useParams, usePathname, useRouter } from "next/navigation";
import { formatRelativeTime } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { decodeAndEncodeCommitPath, getInternalPathFromExternalURL, getParentPath } from "@/lib/utils";
import Link from "next/link";
import { formatCommitMessageWithLinks } from "@/lib/formatCommit";
import { buildFullUrl } from '@/lib/utils';
import { RepositoryBreadcrumb } from "@/components/RepositoryMain/RepositoryBreadcrumb";
import { RepositoryTableTreeHeader } from "@/components/RepositoryMain/RepositoryTableHeader";
import { CopyPathButton } from "@/components/CopyPathButton";

type TreeNode = {
    name: string;
    children?: TreeNode[];
};

const mockTree: TreeNode[] = [
    { name: "src", children: [{ name: "components" }, { name: "pages" }] },
    { name: "public" },
    { name: "README.md" }
];

export default function DirectoryPage() {
    const { provider, username, reponame } = useParams() as {
        provider: string;
        username: string;
        reponame: string;
    };

    const currentPath = usePathname();
    const router = useRouter();
    const params = useParams();
    const basepath = "/repositories/" + provider + "/" + username + "/" + reponame;

    const slug = params.slug;
    const expression = Array.isArray(slug) ? slug.join('/') : slug ?? ''

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
    const [centered, setCentered] = useState(false);

    // Persist Tree-State 
    useEffect(() => {
        const saved = localStorage.getItem("expandedTree");
        if (saved) setExpanded(JSON.parse(saved));
    }, []);

    useEffect(() => {
        localStorage.setItem("expandedTree", JSON.stringify(expanded));
    }, [expanded]);

    const toggleNode = (key: string) => {
        setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        console.log("Dropped files:", files);
        // Upload logic can be placed here.
    };

    // console.log("slug       = ", slug);
    // console.log("currentpath= ", currentPath);
    // console.log("params     = ", params);
    // console.log("expression = ", expression);

    const {
        repository,
        initialEntries,
        branch,
        path,
        loadingRepo,
        errorRepo,
        parentOwner,
        parentRepo,
        parentBranch,
        submodules,
        contributors,
        forkContent,
        branchCommits,
    } = useRepositoryViewLogic({
        provider,
        username,
        reponame,
        expression
    });

    if (loadingRepo || errorRepo || !repository || !branch) {
        return (
            <div className="flex w-full h-screen animate-pulse">
                {/* Sidebar Skeleton */}
                {sidebarOpen && (
                    <aside className="w-[300px] border-r bg-muted/30 p-4 flex flex-col gap-4 mt-12">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-muted rounded" />
                            <div className="w-20 h-4 bg-muted rounded" />
                        </div>
                        <div className="flex gap-2">
                            <div className="w-12 h-6 bg-muted rounded" />
                            <div className="w-6 h-6 bg-muted rounded" />
                            <div className="w-6 h-6 bg-muted rounded" />
                        </div>
                        <div className="h-8 bg-muted rounded" />
                        <div className="space-y-2">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="h-4 bg-muted rounded" />
                            ))}
                        </div>
                    </aside>
                )}

                {/* Content Skeleton */}
                <main className={`mt-12 flex-1 p-6 space-y-6 ${centered ? "max-w-[1340px] mx-auto" : ""}`}>
                    {/* Headerzeile */}
                    <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-muted rounded" />
                            <div className="w-40 h-4 bg-muted rounded" />
                            <div className="w-24 h-6 bg-muted rounded" />
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-24 h-6 bg-muted rounded" />
                            <div className="w-6 h-6 bg-muted rounded" />
                        </div>
                    </div>

                    {/* Commit Info */}
                    <div className="flex justify-between items-center bg-muted text-sm px-3 py-2 rounded-md">
                        <div className="w-40 h-4 bg-muted rounded" />
                        <div className="flex gap-3 items-center">
                            <div className="w-16 h-4 bg-muted rounded" />
                            <div className="w-20 h-4 bg-muted rounded" />
                            <div className="w-16 h-6 bg-muted rounded" />
                        </div>
                    </div>

                    {/* Table Skeleton */}
                    <div className="border rounded-md text-sm overflow-hidden">
                        <div className="grid grid-cols-3 px-3 py-2 bg-muted font-semibold text-muted-foreground">
                            <div className="w-24 h-4 bg-muted rounded" />
                            <div className="w-40 h-4 bg-muted rounded" />
                            <div className="w-32 h-4 bg-muted rounded" />
                        </div>
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="grid grid-cols-3 px-3 py-2 border-t items-center">
                                <div className="w-24 h-4 bg-muted rounded" />
                                <div className="w-40 h-4 bg-muted rounded" />
                                <div className="w-32 h-4 bg-muted rounded" />
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="flex w-full h-screen">
            {/* Sidebar */}
            {sidebarOpen && (
                <aside className="w-[300px] border-r bg-muted/30 p-4 flex flex-col gap-4 mt-12">
                    <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" onClick={() => setSidebarOpen(false)}>
                            <PanelLeftCloseIcon className="w-5 h-5" />
                        </Button>
                        <span className="text-sm font-medium">Files</span>
                    </div>
                    <div className="flex gap-2">
                        <RepositoryTableTreeHeader
                            repository={repository.data.repository}
                            currentPath={currentPath}
                            onRefSelect={(type, name) => {
                                const rawPath = `/${type}/${name}`;
                                const encodedPath = decodeAndEncodeCommitPath(rawPath);
                                router.push(encodedPath);
                            }}
                            basepath={basepath}
                            path={path}
                            contenttype="tree"
                        />
                        <Button variant="outline" size="icon">+</Button>
                        <Button variant="outline" size="icon">🔍</Button>
                    </div>
                    <Input placeholder="Go to file" />
                    <div className="text-sm space-y-2">
                        {mockTree.map((node) => (
                            <div key={node.name}>
                                <div
                                    className="cursor-pointer flex gap-1 items-center"
                                    onClick={() => node.children && toggleNode(node.name)}
                                >
                                    {node.children && (
                                        <span>{expanded[node.name] ? "▼" : "▶"}</span>
                                    )}
                                    <span>{node.name}</span>
                                </div>
                                {node.children && expanded[node.name] && (
                                    <div className="ml-4 space-y-1">
                                        {node.children.map((child) => (
                                            <div key={child.name}>{child.name}</div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </aside>
            )}

            {/* Content */}
            <main
                className={`mt-12 flex-1 p-6 space-y-6 ${centered ? "max-w-[1340px] mx-auto" : ""}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                {/* Header */}
                <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                        {!sidebarOpen && (
                            <>
                                <Button size="sm" variant="ghost" onClick={() => setSidebarOpen(true)}>
                                    <PanelRightCloseIcon className="w-5 h-5" />
                                </Button>
                                <RepositoryTableTreeHeader
                                    repository={repository.data.repository}
                                    currentPath={currentPath}
                                    onRefSelect={(type, name) => {
                                        const rawPath = `/${type}/${name}`;
                                        const encodedPath = decodeAndEncodeCommitPath(rawPath);
                                        router.push(encodedPath);
                                    }}
                                    basepath={basepath}
                                    path={path}
                                    contenttype="tree"
                                />
                            </>
                        )}
                        <RepositoryBreadcrumb
                            path={path ?? ""}
                            basepath={basepath}
                            contentType="tree"
                            commit={branch}
                            repository={reponame} />
                        <CopyPathButton />
                    </div>
                    <div className="flex items-center gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">Add file</Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>Create new file</DropdownMenuItem>
                                <DropdownMenuItem>Upload files</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <EllipsisIcon className="w-4 h-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem>Copy path</DropdownMenuItem>
                                <DropdownMenuItem>Copy permalink</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">Delete directory</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuLabel className="text-xs text-muted-foreground">View options</DropdownMenuLabel>
                                <DropdownMenuCheckboxItem checked={centered} onCheckedChange={setCentered}>
                                    Center content
                                </DropdownMenuCheckboxItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* Commit Info */}
                <div className="flex justify-between items-center bg-muted text-sm px-3 py-2 rounded-md">
                    <span>feat: add loading</span>
                    <div className="flex gap-3 items-center">
                        <span className="text-muted-foreground">abc1234</span>
                        <span>2 days ago</span>
                        <Button variant="ghost" size="sm">History</Button>
                    </div>
                </div>

                {/* Table */}
                <div className="border rounded-md text-sm overflow-hidden">
                    <div className="grid grid-cols-3 px-3 py-2 bg-muted font-semibold text-muted-foreground">
                        <div>Name</div>
                        <div>Last commit message</div>
                        <div>Last commit date</div>
                    </div>
                    {/* Parent directory entry */}
                    {path !== "" && (
                        <Link href={buildFullUrl(getParentPath(currentPath ?? ""))}>
                            <div className="grid grid-cols-3 px-3 py-2 border-t items-center">
                                <div>
                                    <FolderIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                                    ..
                                </div>
                                <div className="text-muted-foreground italic">–</div>
                                <div className="text-muted-foreground italic">–</div>
                            </div>
                        </Link>
                    )}

                    {initialEntries.map((entry, index) => {
                        const isTree = entry.type === "tree"
                        const isCommit = entry.type === "commit"
                        const hasSubmodule = isCommit && submodules?.[entry.name]
                        const submodulePath = hasSubmodule
                            ? getInternalPathFromExternalURL(
                                submodules[entry.name].replace(/\.git$/, "") + `/tree/${entry.oid}`,
                                provider
                            )
                            : null

                        const pathPrefix = path ? path + "/" : "";
                        const rawPath = `${basepath}/${isTree || isCommit ? "tree" : "blob"}/${branch}/${pathPrefix}${entry.name}`;
                        const href = decodeAndEncodeCommitPath(rawPath);
                        const Icon = isCommit ? FolderCommitIcon : isTree ? FolderIcon : FileIcon;
                        const Wrapper = hasSubmodule ? "a" : Link
                        const wrapperProps = hasSubmodule && submodulePath
                            ? { href: submodulePath }
                            : { href };

                        return (
                            <Wrapper
                                key={index}
                                {...wrapperProps}
                            >
                                <div key={index} className="grid grid-cols-3 px-3 py-2 border-t items-center" >
                                    <div><Icon className="w-4 h-4 mr-2 text-muted-foreground" />
                                        {isCommit ? `${entry.name} @ ${entry.oid.slice(0, 7)}` : entry.name}</div>
                                    <div>{entry.message
                                        ? formatCommitMessageWithLinks(entry.message, currentPath, entry.oid)
                                        : <Skeleton className="h-4 w-[160px]" />}</div>
                                    <div>
                                        {entry.committedDate
                                            ? formatRelativeTime(entry.committedDate)
                                            : <Skeleton className="h-4 ml-auto" />}
                                    </div>
                                </div>
                            </Wrapper>
                        )
                    })}
                </div>
            </main>
        </div>
    );
}
