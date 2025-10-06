import { ExtendedRepository } from "@/types/typesRepository"
import { RepositoryTableSelector } from "./RepositoryTableHeader/RepositoryTableSelector"
import { RepositoryTableControls } from "./RepositoryTableHeader/RepositoryTableControls"

export type RepositoryTableHeaderProps = {
  repository: ExtendedRepository;
  currentPath: string;
  onRefSelect: (type: "branch" | "tag", name: string) => void;
  basepath: string;
  path?: string;
  contenttype?:string;
}

export function RepositoryTableHeader({
  repository,
  currentPath,
  onRefSelect,
  basepath,
  path="",
  contenttype="tree"
}: RepositoryTableHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <RepositoryTableSelector
        defaultBranch={repository.defaultBranchRef.name}
        selected={repository.defaultBranchRef.name}
        branches={repository.branches.nodes.map(b => b.name)}
        tags={repository.tags.nodes.map(t => t.name)}
        branchCount={repository.branches.totalCount}
        tagCount={repository.tags.totalCount}
        currentPath={currentPath}
        onSelect={onRefSelect}
        basepath={basepath}
        path={path}
        contenttype={contenttype}
      />
      <RepositoryTableControls />
    </div>
  )
}


export function RepositoryTableTreeHeader({
  repository,
  currentPath,
  onRefSelect,
  basepath,
  path="",
  contenttype="tree"
}: RepositoryTableHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <RepositoryTableSelector
        defaultBranch={repository.defaultBranchRef.name}
        selected={repository.defaultBranchRef.name}
        branches={repository.branches.nodes.map(b => b.name)}
        tags={repository.tags.nodes.map(t => t.name)}
        branchCount={repository.branches.totalCount}
        tagCount={repository.tags.totalCount}
        currentPath={currentPath}
        onSelect={onRefSelect}
        showTags={false}
        showBranches={false}
        basepath={basepath}
        path={path}
        contenttype={contenttype}
      />
    </div>
  )
}
