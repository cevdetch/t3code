import { type BlockStore } from '../formatting/BlockStore.js';
import type { FormattingStore } from '../formatting/FormattingStore.js';
import { type PendingStyleType } from '../model/inlineStyles.js';
import type { TextEdit } from '../model/textEdit.js';
export interface EditContext extends TextEdit {
    pendingStyles: readonly PendingStyleType[];
    pendingStyleRemovals: readonly PendingStyleType[];
}
export declare class EditPipeline {
    private readonly formattingStore;
    private readonly blockStore;
    constructor(formattingStore: FormattingStore, blockStore: BlockStore);
    processTextChange(text: string, context: EditContext): void;
    private continueBlockOnNewline;
    private applyPendingStyles;
}
//# sourceMappingURL=EditPipeline.d.ts.map