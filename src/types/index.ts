export type Unit = 'lines' | 'chars';

export interface SourceParams {
  file: string;
  start_pattern: string;
  end_pattern?: string;
  line_count?: number;
}

export interface TargetParams {
  file: string;
  marker: string;
  position: 'before' | 'after' | 'replace';
  replace_pattern?: string;
}

export interface CopyPasteParams {
  source: SourceParams;
  target: TargetParams;
  cut?: boolean;
}

export interface CopyPasteResult {
  success: boolean;
  message: string;
  contentMoved?: string;
  sourceModified?: boolean;
  targetModified?: boolean;
}

export interface StorageService {
  readContent(file: string): Promise<string>;
  writeContent(file: string, content: string): Promise<void>;
  fileExists(file: string): Promise<boolean>;
  extractContentByPattern(file: string, startPattern: string, endPattern?: string, lineCount?: number): Promise<string>;
  insertContentByMarker(file: string, marker: string, content: string, position: 'before' | 'after' | 'replace', replacePattern?: string): Promise<void>;
  removeContentByPattern(file: string, startPattern: string, endPattern?: string, lineCount?: number): Promise<void>;
}