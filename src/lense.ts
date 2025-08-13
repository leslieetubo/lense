import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export class LenseProvider implements vscode.TreeDataProvider<Dependency> {
  constructor() {}

  getTreeItem(element: Dependency): vscode.TreeItem {
    return element;
  }

  getChildren(element?: Dependency): Thenable<Dependency[]> {
    /* return dummy data if no workspace is open */
    if (!element) {
      // Top-level: return foundry-related dummy data
      return Promise.resolve([
        new Dependency('forge-std', '1.8.2', vscode.TreeItemCollapsibleState.Collapsed),
        new Dependency('openzeppelin-contracts', '5.0.2', vscode.TreeItemCollapsibleState.Collapsed),
        new Dependency('solmate', '6.7.0', vscode.TreeItemCollapsibleState.Collapsed),
        new Dependency('chainlink', '0.8.0', vscode.TreeItemCollapsibleState.None),
        new Dependency('erc4626', '1.0.0', vscode.TreeItemCollapsibleState.None)
      ]);
    }
    
    // Sub-dependencies for expandable items
    if (element.label === 'forge-std') {
      return Promise.resolve([
        new Dependency('Test.sol', 'contract', vscode.TreeItemCollapsibleState.None),
        new Dependency('Script.sol', 'contract', vscode.TreeItemCollapsibleState.None),
        new Dependency('console.sol', 'library', vscode.TreeItemCollapsibleState.None)
      ]);
    }
    
    if (element.label === 'openzeppelin-contracts') {
      return Promise.resolve([
        new Dependency('ERC20.sol', 'contract', vscode.TreeItemCollapsibleState.None),
        new Dependency('ERC721.sol', 'contract', vscode.TreeItemCollapsibleState.None),
        new Dependency('Ownable.sol', 'contract', vscode.TreeItemCollapsibleState.None),
        new Dependency('ReentrancyGuard.sol', 'contract', vscode.TreeItemCollapsibleState.None)
      ]);
    }
    
    if (element.label === 'solmate') {
      return Promise.resolve([
        new Dependency('ERC20.sol', 'optimized', vscode.TreeItemCollapsibleState.None),
        new Dependency('SafeTransferLib.sol', 'library', vscode.TreeItemCollapsibleState.None),
        new Dependency('FixedPointMathLib.sol', 'library', vscode.TreeItemCollapsibleState.None)
      ]);
    }
    
    return Promise.resolve([]);
  }

}

class Dependency extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    private version: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState
  ) {
    super(label, collapsibleState);
    this.tooltip = `${this.label}-${this.version}`;
    this.description = this.version;
  }

  iconPath = {
    light: vscode.Uri.file(path.join(__filename, '..', '..', 'media', 'light', 'vite.svg')),
    dark: vscode.Uri.file(path.join(__filename, '..', '..', 'media', 'dark', 'vite.svg'))
  };
}

export class LenseResources implements vscode.TreeDataProvider<Dependency> {
  constructor() {}
  getTreeItem(element: Dependency): vscode.TreeItem {
    return element;
  }

  getChildren(element?: Dependency): Thenable<Dependency[]> {
    if (!element) {
      // Return resources at the top level
      return Promise.resolve([
        new Dependency('Resources', 'v1.0.0', vscode.TreeItemCollapsibleState.Collapsed)
      ]);
    }
    
    // Sub-resources for expandable items
    if (element.label === 'Resources') {
      return Promise.resolve([
        new Dependency('Images', 'folder', vscode.TreeItemCollapsibleState.Collapsed),
        new Dependency('Scripts', 'folder', vscode.TreeItemCollapsibleState.Collapsed),
        new Dependency('Styles', 'folder', vscode.TreeItemCollapsibleState.Collapsed)
      ]);
    }
    
    return Promise.resolve([]);
  }
}

