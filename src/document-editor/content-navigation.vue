<template>
    <div>
        <div class="col-lg-9 control-section" id="target" >
            <div id='documenteditor_titlebar' class="e-de-ctn-title">
                <label id="documenteditor_title_name" :style="titileStyle">{{ documentName }}</label>
            </div>
            <div style="display:block; height: calc(100vh - 230px);">
            <ejs-documenteditorcontainer ref="doceditcontainer" :serviceUrl="hostUrl" :toolbarMode="'Ribbon'" :toolbarItems="toolbarItems"
                :fileMenuItems="fileMenuItems" :fileMenuItemClick="fileMenuItemClick"
                height="100%"></ejs-documenteditorcontainer>
            </div>
        </div>
        <div class="col-lg-3">
            <div class="findings-panel">
                <h3><b>Findings in document</b></h3>
                <div class="hits-count" id="hitsCount">
                    0 hits
                </div>
                <div class="divider"></div>
                <div id="findingsContainer"></div>
                <button id="nextHighlight" class="e-btn action-button" v-on:click="nextHighlight">
                    Next Highlight
                </button>
            </div>
        </div>
        <div id="action-description">
            <p>This example demonstrates how to highlight content in a DOCX editor and navigate between highlighted occurrences through an interactive content navigation experience.</p>
        </div>
        <div id="description">
            <p>This example showcases content navigation capabilities in the Document Editor, including: </p>
            <p><strong>Key Features</strong></p>
            <ul>
                <li>Find and highlight content in the document.</li>
                <li>Create bookmarks and navigate between findings.</li>
                <li>View findings with page numbers and previews in a dedicated pane.</li>
            </ul>
            <p><strong>Documentation Links</strong></p>
            <ul>
            <li><p style="display: block;">
                <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/vue/bookmark#select-and-navigate-to-a-bookmark" rel="noopener noreferrer">
                Content Navigation in Vue DOCX Editor</a></p>
            </li>
            <li><p style="display: block;">
                <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/document-editor/index-default" rel="noopener noreferrer">
                API Reference</a></p>
            </li>
            </ul>
            <p style="display: block;">Looking for the full Vue DOCX Editor overview, features, pricing, and documentation? Visit the 
                <a target="_blank" href="https://www.syncfusion.com/docx-editor-sdk/vue-docx-editor" rel="noopener noreferrer">
                Vue DOCX Editor</a> page.</p>
        </div>
    </div>
</template>
<style>
    .single-line {
        cursor: text !important;
        outline: none;
    }

    .findings-panel {
        box-sizing: border-box;
        display: flex;
        flex: 0 0 300px;
        flex-direction: column;
        width: 100%;
        height: calc(100vh - 150px);
        padding: 28px 20px;
        overflow-y: auto;
        border-left: 1px solid #e5e7eb;
    }

    .findings-panel h3 {
        margin: 0;
        color: inherit;
        font-size: 18px;
        font-weight: 600;
    }

    .hits-count {
        margin-top: 12px;
        margin-bottom: 20px;
        font-size: 14px;
    }

    .divider {
        flex: 0 0 auto;
        height: 1px;
        margin-bottom: 12px;
        background: #e5e7eb;
    }

    .empty-findings {
        padding: 20px 0;
        font-size: 14px;
    }

    .finding-card {
        position: relative;
        margin-bottom: 18px;
        padding: 14px 12px 18px 18px;
        border-bottom: 1px solid #e5e7eb;
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            border-radius 0.2s ease;
    }

    .finding-card:last-of-type {
        border-bottom: none;
    }

    .finding-card:hover {
        border-radius: 8px;
    }

    .finding-card:focus-visible {
        border-radius: 8px;
        outline: none;
        box-shadow: 0 0 0 2px #2563eb;
    }

    .finding-card.active {
        background: rgba(99, 102, 241, 0.15);
        border-radius: 8px;
    }

    .finding-indicator {
        position: absolute;
        top: 14px;
        left: 0;
        width: 4px;
        height: 48px;
        border-radius: 4px;
    }

    .result-page {
        margin-bottom: 6px;
        font-size: 18px;
        font-weight: 700;
    }

    .result-highlight {
        font-size: 14px;
        line-height: 20px;
        letter-spacing: 0.3px;

        display: -webkit-box;
        line-clamp: 2;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    .action-button {
        width: 100%;
        min-height: 52px;
        margin-top: auto;
        font-size: 16px;
        border: 1px solid #d1d5db;
        border-radius: 10px;
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            border-color 0.2s ease;
    }

    .action-button:hover:not(:disabled) {
        border-color: #9ca3af;
    }

    .action-button:disabled {
        cursor: not-allowed;
        opacity: 0.7;
    }

    .findings-panel::-webkit-scrollbar {
        width: 6px;
    }

    .findings-panel::-webkit-scrollbar-thumb {
        border-radius: 10px;
    }

    @media screen and (max-width: 992px) {
        .content-navigation-layout {
            display: block;
        }

        .findings-panel {
            width: 100%;
            height: calc(100vh - 150px);
            min-height: 300px;
            border-top: 1px solid #e5e7eb;
            border-left: none;
        }

        .action-button {
            margin-top: 14px;
        }
    }

#container-wrapper {
    display: flex;
    height: 700px;
}

#document-area {
    flex: 1;
}

.ej2-new {
    height: 590px;
}

</style>
<script>
import {
    DocumentEditorContainerComponent,
    Toolbar, Ribbon
} from '@syncfusion/ej2-vue-documenteditor';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-vue-popups';
import { weblayout } from './data';

export default {
    components: {
        'ejs-documenteditorcontainer': DocumentEditorContainerComponent
    },
    data: function () {
        return {
            hostUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/',
            documentName: 'Content Navigation',
            titileStyle:
                'text-transform:capitalize;font-weight:400;font-family:inherit;text-overflow:ellipsis;white-space:pre;overflow:hidden;user-select:none;cursor:text; vertical-align:text-top',
            activeIndex: 0,
            findings: [],
            PARAGRAPHS: [
                {
                    bookmark: 'Para_Bookmark_1',
                    text: 'The giant panda, which only lives in China outside of captivity, has captured the hearts of people of all ages across the globe.',
                    color: '#ec4899'
                },
                {
                    bookmark: 'Para_Bookmark_2',
                    text: 'DNA analysis has put one mystery to rest. It has revealed that while the red panda is a distant relation, the giant panda\'s closest relative is the spectacled bear from South America.',
                    color: '#3b82f6'
                },
                {
                    bookmark: 'Para_Bookmark_3',
                    text: 'Researchers have recently discovered that the gene responsible for tasting savory or umami flavors, such as meat, is inactive in giant pandas.',
                    color: '#22c55e'
                },
            ],
            fileMenuItems: [
                {
                    text: 'Export',
                    id: 'custom_item',
                    iconCss: 'e-icons e-export',
                    items: [
                        { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                        { id: 'docx', text: 'Word Document (*.docx)' },
                        { id: 'dotx', text: 'Word Template (*.dotx)' },
                        { id: 'text', text: 'Plain Text (*.txt)' },
                        { id: 'pdf', text: 'PDF (*.pdf)' },
                        { id: 'html', text: 'HyperText Markup Language (*.html)' },
                        { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                        { id: 'md', text: 'Markdown (*.md)' },
                        { id: 'odt', text: 'OpenDocument Text (*.odt)' },
                        { id: 'wordml', text: 'Word XML Document (*.xml)' }
                    ]
                },
                'Print'
            ],
            toolbarItems: [
                'Undo',
                'Redo',
                'Separator',
                'Image',
                'Table',
                'Hyperlink',
                'Bookmark',
                'TableOfContents',
                'Separator',
                'Header',
                'Footer',
                'PageSetup',
                'PageNumber',
                'Break',
                'Separator',
                'Find',
                'Separator',
                'Comments',
                'TrackChanges',
                'Separator',
                'LocalClipboard',
                'Separator',
                'FormFields',
                'UpdateFields'
            ]
        };
    },
    provide: {
        DocumentEditorContainer: [Toolbar, Ribbon]
    },
    methods: {
        fileMenuItemClick: function (args) {
            if (args.item.id) {
                let value = args.item.id;
                switch (value) {
                    case 'docx':
                        this.save('Docx');
                        break;
                    case 'sfdt':
                        this.save('Sfdt');
                        break;
                    case 'text':
                        this.save('Txt');
                        break;
                    case 'dotx':
                        this.save('Dotx');
                        break;
                    case 'pdf':
                        this.formatSave('Pdf');
                        break;
                    case 'html':
                        this.formatSave('Html');
                        break;
                    case 'odt':
                        this.formatSave('Odt');
                        break;
                    case 'md':
                        this.formatSave('Md');
                        break;
                    case 'rtf':
                        this.formatSave('Rtf');
                        break;
                    case 'wordml':
                        this.formatSave('Xml');
                        break;
                }
            }
        },
        save: function (format) {
            let documentEditor = this.$refs.doceditcontainer.ej2Instances.documentEditor;
            documentEditor.save(
                documentEditor.documentName === '' ? 'sample' : documentEditor.documentName,
                format
            );
        },
        formatSave: function (type) {
            let documentEditor = this.$refs.doceditcontainer.ej2Instances.documentEditor;
            let containerElement = this.$refs.doceditcontainer.ej2Instances.element;
            createSpinner({ target: containerElement });
            showSpinner(containerElement);
            let format = type;
            let url = documentEditor.serviceUrl + 'Export';
            let http = new XMLHttpRequest();
            http.open('POST', url);
            http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            http.responseType = 'blob';
            let sfdt = {
                Content: documentEditor.serialize(),
                Filename: documentEditor.documentName,
                Format: '.' + format
            };
            http.onload = function () {
                if (http.status === 200) {
                    let responseData = http.response;
                    let blobUrl = URL.createObjectURL(responseData);
                    let downloadLink = document.createElement('a');
                    downloadLink.href = blobUrl;
                    downloadLink.download = documentEditor.documentName + '.' + format.toLowerCase();
                    document.body.appendChild(downloadLink);
                    hideSpinner(containerElement);
                    downloadLink.click();
                    document.body.removeChild(downloadLink);
                    URL.revokeObjectURL(blobUrl);
                } else {
                    console.error('Request failed with status:', http.status);
                    hideSpinner(containerElement);
                }
            };
            http.send(JSON.stringify(sfdt));
        },
        getPreview: function (text) {
            return text.split(' ').slice(0, 8).join(' ') + '...';
        },
        createBookmarks: function () {
            let editor = this.$refs.doceditcontainer.ej2Instances.documentEditor;
            let data = [];
            let self = this;
            this.PARAGRAPHS.forEach(function (item) {
                editor.search.findAll(item.text);
                let results = editor.search.searchResults;
                if (results.length > 0) {
                    editor.search.searchResults.index = 0;
                    let pageNumber = editor.selection.startPage;
                    editor.selection.characterFormat.highlightColor = 'Yellow';
                    editor.editor.insertBookmark(item.bookmark);
                    data.push({
                        bookmark: item.bookmark,
                        pageNumber: pageNumber,
                        preview: self.getPreview(item.text),
                        color: item.color
                    });
                }
                results.clear();
            });
            editor.selection.moveToDocumentStart();
            this.findings = data;
            this.renderFindings();
            editor.isReadOnly = true;
        },
        renderFindings: function () {
            let panel = document.getElementById('findingsContainer');
            panel.innerHTML = '';
            document.getElementById('hitsCount').innerHTML = this.findings.length + ' hits';
            let self = this;
            this.findings.forEach(function (item, index) {
                let card = document.createElement('div');
                card.className = 'finding-card' + (self.activeIndex === index ? ' active' : '');
                card.innerHTML =
                    '<span class="finding-indicator" style="background-color:' + item.color + ';" aria-hidden="true"></span>' +
                    '<div class="result-page">Page ' + item.pageNumber + '</div>' +
                    '<div class="result-highlight">' + item.preview + '</div>';
                card.onclick = function () {
                    self.navigateToBookmark(item.bookmark, index);
                };
                panel.appendChild(card);
            });
        },
        navigateToBookmark: function (bookmark, index) {
            let documentEditor = this.$refs.doceditcontainer.ej2Instances.documentEditor;
            documentEditor.selection.selectBookmark(bookmark);
            this.activeIndex = index;
            this.renderFindings();
        },
        nextHighlight: function () {
            if (!this.findings.length) {
                return;
            }
            let nextIndex = (this.activeIndex + 1) % this.findings.length;
            this.navigateToBookmark(this.findings[nextIndex].bookmark, nextIndex);
        },
        },
    mounted() {
        let self = this;
        this.$nextTick(function () {
            let obj = self.$refs.doceditcontainer.ej2Instances.documentEditor;
            obj.open(JSON.stringify(weblayout));
            obj.documentName = 'Conent Navigation';
            self.$refs.doceditcontainer.ej2Instances.documentEditorSettings.showRuler = true;
            self.$refs.doceditcontainer.ej2Instances.documentEditorSettings.showNavigationPane = false;
            obj.pageOutline = '#E0E0E0';
            obj.acceptTab = true;
            obj.resize();
            setTimeout(function () {
                self.createBookmarks();
            }, 500);
        });
    }
};
</script>
