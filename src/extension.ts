import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { reactNativeScreenLogic } from './react-native/screen/logic';
import { reactNativeScreen } from './react-native/screen/screen';
import { reactNativeScreenStyles } from './react-native/screen/styles';
import { reactNativeScreenTypes } from './react-native/screen/types';
import { reactNativeScreenIndex } from './react-native/screen/index';
import { reactNativeComponentIndex } from './react-native/component';
import { reactNativeComponent } from './react-native/component/component';
import { reactNativeComponentStyles } from './react-native/component/styles';
import { reactNativeComponentTypes } from './react-native/component/types';

function createFile(dirPath: string, fileName: string, content: string) {
  const filePath = path.join(dirPath, fileName);
  
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content);
  }
}

function formatDirName (dirname:string){
  if(dirname.includes('-'))  {
    return dirname
      .toLowerCase()
      .replace(/([-_][a-z])/g, group => group.toUpperCase().replace('-', '').replace('_', ''))
      .replace(/^./, dirname[0].toUpperCase());
}

  return dirname.replace(/^./, dirname[0].toUpperCase());
}

export function activate(context: vscode.ExtensionContext) {
  let addComponentsReact = vscode.commands.registerCommand('extension.generateComponentReact', (uri: vscode.Uri) => {
    const dirPath = uri.fsPath;
    const dirName = path.basename(dirPath);

		// createFile(dirPath, `${dirName}.tsx`, tsx.replaceAll('[foldername]',dirName));
    // createFile(dirPath, `${dirName}.styles.ts`, styles.replaceAll('[foldername]',dirName));
    // createFile(dirPath, `${dirName}.types.ts`, types.replaceAll('[foldername]',dirName));
    // createFile(dirPath, `index.ts`, index.replaceAll('[foldername]', dirName));
  });
  let addScreenReact = vscode.commands.registerCommand('extension.generateScreenReact', (uri: vscode.Uri) => {
    const dirPath = uri.fsPath;
    const dirName = path.basename(dirPath);

		// createFile(dirPath, `${dirName}.logic.tsx`, logic.replaceAll('[foldername]',dirName));
		// createFile(dirPath, `${dirName}.screen.tsx`, screen.replaceAll('[foldername]',dirName));
    // createFile(dirPath, `${dirName}.styles.ts`, styles.replaceAll('[foldername]',dirName));
    // createFile(dirPath, `${dirName}.types.ts`, typesScreen.replaceAll('[foldername]',dirName));
    // createFile(dirPath, `index.ts`, indexScreen.replaceAll('[foldername]', dirName));
  });
  let addComponentsReactNative = vscode.commands.registerCommand('extension.generateComponentReactNative', (uri: vscode.Uri) => {
    const dirPath = uri.fsPath;
    const dirName = path.basename(dirPath);

    const replaceContent = (content: string) => content.replaceAll('[foldername]',dirName).replaceAll('[foldername-formatted]', formatDirName(dirName));

    createFile(dirPath, `index.ts`, replaceContent(reactNativeComponentIndex));
		createFile(dirPath, `${dirName}.tsx`, replaceContent(reactNativeComponent));
    createFile(dirPath, `${dirName}.styles.ts`, replaceContent(reactNativeComponentStyles));
    createFile(dirPath, `${dirName}.types.ts`, replaceContent(reactNativeComponentTypes));
  });
  let addScreenReactNative = vscode.commands.registerCommand('extension.generateScreenReactNative',async (uri: vscode.Uri) => {
    const dirPath = uri.fsPath;
    const dirName = path.basename(dirPath);

    const parentDirPath = path.dirname(dirPath);
    const parentDirName = path.basename(parentDirPath);
    const replaceContent = (content: string) => content.replaceAll('[foldername]',dirName).replaceAll('[foldername-formatted]', formatDirName(`${dirName}${parentDirName.replace(/^./, parentDirName[0].toUpperCase())}`));

    createFile(dirPath, `index.ts`, replaceContent(reactNativeScreenIndex));
    createFile(dirPath, `${dirName}.logic.tsx`, replaceContent(reactNativeScreenLogic));
		createFile(dirPath, `${dirName}.screen.tsx`, replaceContent(reactNativeScreen));
    createFile(dirPath, `${dirName}.styles.ts`, replaceContent(reactNativeScreenStyles));
    createFile(dirPath, `${dirName}.types.ts`, replaceContent(reactNativeScreenTypes));
  });

  context.subscriptions.push(addComponentsReact);
  context.subscriptions.push(addScreenReact);
  context.subscriptions.push(addScreenReactNative);
  context.subscriptions.push(addComponentsReactNative);
}

export function deactivate() {}