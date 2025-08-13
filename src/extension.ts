import * as vscode from 'vscode';
import { LenseProvider, LenseResources } from './lense';

let myStatusBarItem: vscode.StatusBarItem;

export function activate(context: vscode.ExtensionContext) {

    console.log('Congratulations, your extension "Webview" is up and running now');

    const myCommandId = 'sample.showSelectionCount';
    const lensedepProvider = new LenseProvider();
    const lenseResources = new LenseResources();
    vscode.window.registerTreeDataProvider('lense-view', lensedepProvider);
    vscode.window.registerTreeDataProvider('lense-view.resources', lenseResources);

    context.subscriptions.push(vscode.commands.registerCommand(myCommandId, () => {
		const n = getNumberOfSelectedLines(vscode.window.activeTextEditor);
		vscode.window.showInformationMessage(`Yeah, ${n} line(s) selected... Keep going!`);
	}));

    let webview = vscode.commands.registerCommand('foundry-lense.webview', () => {

        let panel = vscode.window.createWebviewPanel("webview", "Foundry Lense", {
            viewColumn: vscode.ViewColumn.One,
        }, {
            localResourceRoots: [
                vscode.Uri.joinPath(context.extensionUri, "media"),
                vscode.Uri.joinPath(context.extensionUri, "lense/dist")
            ],
            enableScripts: true
        });

        const jsPath = panel.webview.asWebviewUri(vscode.Uri.joinPath(context.extensionUri, "lense/dist", "index.js"));
        const cssPath = panel.webview.asWebviewUri(vscode.Uri.joinPath(context.extensionUri, "lense/dist", "index.css"));

        panel.webview.html = `<!doctype html>
            <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <link rel="icon" type="image/svg+xml" href="lense/vite.svg" />
                <link rel="stylesheet" href="${cssPath}" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Lense</title>
            </head>
            <body>
                <div id="root"></div>
                <script type="module" src="${jsPath}"></script>
            </body>
            </html>`;
		});
    
    const term = vscode.window.createTerminal("Foundry Lense");
    context.subscriptions.push(vscode.commands.registerCommand('foundry-lense.terminal', () => {
        term.show();
    }));
    context.subscriptions.push(webview);
    // create a new status bar item that we can now manage
	myStatusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
	myStatusBarItem.command = myCommandId;
	context.subscriptions.push(myStatusBarItem);

	// register some listener that make sure the status bar 
	// item always up-to-date
	context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(updateStatusBarItem));
	context.subscriptions.push(vscode.window.onDidChangeTextEditorSelection(updateStatusBarItem));

	// update status bar item once at start
	updateStatusBarItem();
}

function updateStatusBarItem(): void {
	const n = getNumberOfSelectedLines(vscode.window.activeTextEditor);
	if (n > 0) {
		myStatusBarItem.text = `$(megaphone) ${n} line(s) selected`;
		myStatusBarItem.show();
	} else {
		myStatusBarItem.hide();
	}
}

function getNumberOfSelectedLines(editor: vscode.TextEditor | undefined): number {
	let lines = 0;
	if (editor) {
		lines = editor.selections.reduce((prev, curr) => prev + (curr.end.line - curr.start.line), 0);
	}
	return lines;
}

export function deactivate() { }

