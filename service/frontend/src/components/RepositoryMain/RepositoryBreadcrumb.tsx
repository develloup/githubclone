import { Breadcrumb, BreadcrumbItem, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import Link from "next/link"
import React from "react"

interface RepositoryBreadcrumbProps {
    path: string
    basepath: string
    contentType: string // "tree" or "blob"
    commit: string // branch, tag or SHA commit hash
    repository: string // "github/{user}/{reponame}"
}

export function RepositoryBreadcrumb({
    path,
    basepath,
    contentType,
    commit,
    repository,
}: RepositoryBreadcrumbProps) {
    const segments = path.split("/").filter(Boolean)

    return (
        <Breadcrumb className="flex flex-wrap items-center gap-1 list-none">
            {/* Root-Link zum Repository */}
            <BreadcrumbItem>
                <Link
                    href={`${basepath}/${contentType}/${commit}`}
                    className="text-muted-foreground hover:underline"
                >
                    {repository}
                </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>

            {/* Pfad-Segmente */}
            {segments.map((segment, index) => {
                const isLast = index === segments.length - 1
                const href = `${basepath}/${contentType}/${commit}/${segments
                    .slice(0, index + 1)
                    .join("/")}`

                return (
                    <React.Fragment key={index}>
                        <BreadcrumbItem>
                            {!isLast ? (
                                <Link href={href} className="text-muted-foreground hover:underline">
                                    {segment}
                                </Link>
                            ) : (
                                <span className="text-muted-foreground">{segment}</span>
                            )}
                        </BreadcrumbItem>
                        <BreadcrumbSeparator>/</BreadcrumbSeparator>
                    </React.Fragment>
                )
            })}
        </Breadcrumb>
    )
}