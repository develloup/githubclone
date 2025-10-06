
// The entries for a single repository
type OAuthRepositoryNode = {
  name: string;
  description: string;
  url: string;
  hasDiscussionsEnabled: boolean;
  hasIssuesEnabled: boolean;
  hasProjectsEnabled: boolean;
  hasSponsorshipsEnabled: boolean;
  hasWikiEnabled: boolean;
  isArchived: boolean;
  isPrivate: boolean;
  isFork: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  stargazerCount: number;
  forkCount: number;
  provider: string; // Identification of the provider
  avatarUrl: string;   // Avatar picture URL
};

// PageInfo to handle the cursor
type OAuthPageInfo = {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  endCursor: string;
  startCursor: string;
};

// The response to a repository request
type OAuthRepositories = {
  data: {
    viewer: {
      avatarUrl: string; // Avatar picture URL
      repositories: {
        pageInfo: OAuthPageInfo;
        nodes: OAuthRepositoryNode[];
      };
    };
  };
};

type RepositoryLanguage = {
  name: string;
  color: string;
};

type RepositoryLanguageEdge = {
  size: number;
  node: RepositoryLanguage;
};

type RepositoryLanguages = {
  totalSize: number;
  edges: RepositoryLanguageEdge[];
};

type RepositoryBranchNode = {
  name: string;
};

type RepositoryBranches = {
  totalCount: number;
  nodes: RepositoryBranchNode[];
};

type RepositoryTagNode = {
  name: string;
};

type RepositoryTags = {
  totalCount: number;
  nodes: RepositoryTagNode[];
};

type RepositoryReleaseNode = {
  name: string;
  tagName: string;
  createdAt: string;
  isDraft: boolean;
  isLatest: boolean;
};

type RepositoryReleases = {
  totalCount: number;
  nodes: RepositoryReleaseNode[];
};

type RepositoryCollaboratorNode = {
  login: string;
  contributions: number;
  avatarUrl: string;
  htmlUrl: string;
};

type RepositoryCollaborators = {
  totalCount: number;
  nodes: RepositoryCollaboratorNode[];
};

type RepositoryDeploymentNode = {
  createdAt: string;
  state: string;
  environment: string;
  ref: {
    name: string;
  };
};

type RepositoryDeployments = {
  totalCount: number;
  nodes: RepositoryDeploymentNode[];
};

type RepositoryLicenseInfo = {
  key: string;
  name: string;
  nickname: string;
};

type RepositoryWatchers = {
  totalCount: number;
};

type RepositoryOwner = {
  avatarUrl: string;
};

type RepositoryDefaultBranchRef = {
  name: string;
};

type RepositoryParent = {
    nameWithOwner: string;
    url: string;
    defaultBranchRef: RepositoryDefaultBranchRef;
}

type ExtendedRepository = {
  branches: RepositoryBranches;
  createdAt: string;
  defaultBranchRef: RepositoryDefaultBranchRef;
  deployments: RepositoryDeployments;
  description: string;
  forkCount: number;
  isPrivate: boolean;
  isFork: boolean;
  isArchived:boolean;
  hasDiscussionsEnabled: boolean;
  hasIssuesEnabled: boolean;
  hasProjectsEnabled: boolean;
  hasSponsorshipsEnabled: boolean;
  hasWikiEnabled: boolean;
  homepageUrl: string;
  languages: RepositoryLanguages;
  licenseInfo: RepositoryLicenseInfo | null;
  name: string;
  owner: RepositoryOwner;
  parent?: RepositoryParent | null;
  updatedAt: string;
  pushedAt: string;
  tags: RepositoryTags;
  stargazerCount: number;
  releases: RepositoryReleases;
  url: string;
  watchers: RepositoryWatchers;
};


type OAuthRepository = {
  data: {
    repository: ExtendedRepository;
  }
};

type EntryType = "blob" | "tree" | "commit";

type RepositoryEntry = {
  name: string;
  type: EntryType;
  mode: number;
  oid: string;
  message: string;
  committedDate: string;
};

type RepositoryContents = {
  repository: {
    object: {
      entries: RepositoryEntry[];
    } | null;
    commit: string;
    path: string;
  } | null;
};

type OAuthRepositoryContents = {
  data: RepositoryContents

};

type RepositoryCommitTarget = {
  oid: string
  committedDate: string
  messageHeadline: string
  author: {
    name: string
    email: string
    user: {
      login: string
      avatarUrl: string
      url: string
    } | null
  }
  signature: {
    isValid: boolean
    payload: string
    signature: string
    signer: {
      name: string
      email: string
    } | null
  } | null
  checkSuites: {
    totalCount: number
    nodes: Array<{
      status: string
      conclusion: string
      app: {
        name: string
      }
    }>
  }
  history: {
    totalCount: number
  }
};

type RepositoryBranchCommit = {
  repository: {
    ref: {
      target: RepositoryCommitTarget;
    }
  }
};

type OAuthRepositoryBranchCommit = {
  data: RepositoryBranchCommit
};

type RepositoryFile = {
  content: string;
  mime: string;
};


type ProviderRepositoryFileContentsMap = {
  [provider: string]: RepositoryFile
};

export type { OAuthRepositories, OAuthRepositoryNode, OAuthPageInfo };
export type { ExtendedRepository, RepositoryOwner, RepositoryEntry, RepositoryLanguage, RepositoryLanguageEdge, RepositoryDefaultBranchRef, OAuthRepository };
export type { OAuthRepositoryBranchCommit, RepositoryParent }
export type { RepositoryContents, OAuthRepositoryContents, RepositoryCollaborators, RepositoryCollaboratorNode, RepositoryCommitTarget };
export type { RepositoryFile, ProviderRepositoryFileContentsMap, RepositoryLicenseInfo, RepositoryReleases, RepositoryDeployments, RepositoryLanguages };