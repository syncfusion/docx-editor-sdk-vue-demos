import DOCXEditordefault from './document-editor/default.vue'; 
import DOCXEditorbinduitodocument from './document-editor/bindui-to-document.vue'; 
import DOCXEditoraiwritingassists from './document-editor/ai-writing-assists.vue'; 
import DOCXEditoraismarteditors from './document-editor/ai-smart-editors.vue'; 
import DOCXEditormailmerge from './document-editor/mail-merge.vue'; 
import DOCXEditorcomments from './document-editor/comments.vue'; 
import DOCXEditortrackchanges from './document-editor/track-changes.vue'; 
import DOCXEditorcomparedocuments from './document-editor/compare-documents.vue'; 
import DOCXEditorspellcheck from './document-editor/spell-check.vue'; 
import DOCXEditordocumentprotection from './document-editor/document-protection.vue'; 
import DOCXEditorribboncustomization from './document-editor/ribbon-customization.vue'; 
import DOCXEditorcustomcontextmenu from './document-editor/custom-context-menu.vue'; 
import DOCXEditorautosave from './document-editor/auto-save.vue'; 
import DOCXEditortoolbarcustomization from './document-editor/toolbar-customization.vue'; 
import DOCXEditorcolorpickercustomization from './document-editor/color-picker-customization.vue'; 
import DOCXEditorrighttoleft from './document-editor/right-to-left.vue'; 
import DOCXEditorprint from './document-editor/print.vue'; 
import DOCXEditoradvancedexporting from './document-editor/advanced-exporting.vue'; 
import DOCXEditortableofcontents from './document-editor/table-of-contents.vue'; 
import DOCXEditornotes from './document-editor/notes.vue'; 
import DOCXEditorautoshapes from './document-editor/autoshapes.vue'; 
import DOCXEditorweblayout from './document-editor/web-layout.vue'; 
import DOCXEditorruler from './document-editor/ruler.vue'; 
import DOCXEditorheadingnavigation from './document-editor/heading-navigation.vue'; 
import DOCXEditorcontentnavigation from './document-editor/content-navigation.vue'; 
import DOCXEditorcharacterformatting from './document-editor/character-formatting.vue'; 
import DOCXEditorparagraphformatting from './document-editor/paragraph-formatting.vue'; 
import DOCXEditorstyles from './document-editor/styles.vue'; 
import DOCXEditorbulletsandnumbering from './document-editor/bullets-and-numbering.vue'; 
import DOCXEditorlinksandbookmarks from './document-editor/links-and-bookmarks.vue'; 
import DOCXEditortableformatting from './document-editor/table-formatting.vue'; 
import DOCXEditorsectionformatting from './document-editor/section-formatting.vue'; 
import DOCXEditorheadersandfooters from './document-editor/headers-and-footers.vue'; 
import DOCXEditorformfields from './document-editor/form-fields.vue'; 
import DOCXEditormultiplecolumns from './document-editor/multiple-columns.vue'; 
import DOCXEditorinserttemplates from './document-editor/insert-templates.vue'; 
import DOCXEditorchart from './document-editor/chart.vue'; 
export default [{path: '/', redirect: '/tailwind3/document-editor/default.html'},{ path: '/:theme/document-editor/default.html', component: DOCXEditordefault, meta: {"eCompName":"DOCX Editor","eSampleName":"Default Functionalities","eCategoryName":"Document Editor"} }
,{ path: '/:theme/document-editor/bindui-to-document.html', component: DOCXEditorbinduitodocument, meta: {"eCompName":"DOCX Editor","eSampleName":"Bind UI To Document","eCategoryName":"Document Editor"} }
,{ path: '/:theme/document-editor/ai-writing-assists.html', component: DOCXEditoraiwritingassists, meta: {"eCompName":"DOCX Editor","eSampleName":"Writing Assist","eCategoryName":"Smart AI Solutions"} }
,{ path: '/:theme/document-editor/ai-smart-editors.html', component: DOCXEditoraismarteditors, meta: {"eCompName":"DOCX Editor","eSampleName":"Smart Editor","eCategoryName":"Smart AI Solutions"} }
,{ path: '/:theme/document-editor/mail-merge.html', component: DOCXEditormailmerge, meta: {"eCompName":"DOCX Editor","eSampleName":"Mail Merge","eCategoryName":"Mail Merge"} }
,{ path: '/:theme/document-editor/comments.html', component: DOCXEditorcomments, meta: {"eCompName":"DOCX Editor","eSampleName":"Comments","eCategoryName":"Review"} }
,{ path: '/:theme/document-editor/track-changes.html', component: DOCXEditortrackchanges, meta: {"eCompName":"DOCX Editor","eSampleName":"Track Changes","eCategoryName":"Review"} }
,{ path: '/:theme/document-editor/compare-documents.html', component: DOCXEditorcomparedocuments, meta: {"eCompName":"DOCX Editor","eSampleName":"Compare Documents","eCategoryName":"Review"} }
,{ path: '/:theme/document-editor/spell-check.html', component: DOCXEditorspellcheck, meta: {"eCompName":"DOCX Editor","eSampleName":"Spell Checking","eCategoryName":"Review"} }
,{ path: '/:theme/document-editor/document-protection.html', component: DOCXEditordocumentprotection, meta: {"eCompName":"DOCX Editor","eSampleName":"Document Protection","eCategoryName":"Security"} }
,{ path: '/:theme/document-editor/ribbon-customization.html', component: DOCXEditorribboncustomization, meta: {"eCompName":"DOCX Editor","eSampleName":"Ribbon Customization","eCategoryName":"Customization"} }
,{ path: '/:theme/document-editor/custom-context-menu.html', component: DOCXEditorcustomcontextmenu, meta: {"eCompName":"DOCX Editor","eSampleName":"Custom Context Menu","eCategoryName":"Customization"} }
,{ path: '/:theme/document-editor/auto-save.html', component: DOCXEditorautosave, meta: {"eCompName":"DOCX Editor","eSampleName":"Auto Save","eCategoryName":"Customization"} }
,{ path: '/:theme/document-editor/toolbar-customization.html', component: DOCXEditortoolbarcustomization, meta: {"eCompName":"DOCX Editor","eSampleName":"Toolbar Customization","eCategoryName":"Customization"} }
,{ path: '/:theme/document-editor/color-picker-customization.html', component: DOCXEditorcolorpickercustomization, meta: {"eCompName":"DOCX Editor","eSampleName":"Color Picker Customization","eCategoryName":"Customization"} }
,{ path: '/:theme/document-editor/right-to-left.html', component: DOCXEditorrighttoleft, meta: {"eCompName":"DOCX Editor","eSampleName":"Right To Left","eCategoryName":"RTL"} }
,{ path: '/:theme/document-editor/print.html', component: DOCXEditorprint, meta: {"eCompName":"DOCX Editor","eSampleName":"Print","eCategoryName":"Exporting"} }
,{ path: '/:theme/document-editor/advanced-exporting.html', component: DOCXEditoradvancedexporting, meta: {"eCompName":"DOCX Editor","eSampleName":"Advanced Exporting","eCategoryName":"Exporting"} }
,{ path: '/:theme/document-editor/table-of-contents.html', component: DOCXEditortableofcontents, meta: {"eCompName":"DOCX Editor","eSampleName":"Table of Contents","eCategoryName":"References"} }
,{ path: '/:theme/document-editor/notes.html', component: DOCXEditornotes, meta: {"eCompName":"DOCX Editor","eSampleName":"Footnotes and Endnotes","eCategoryName":"References"} }
,{ path: '/:theme/document-editor/autoshapes.html', component: DOCXEditorautoshapes, meta: {"eCompName":"DOCX Editor","eSampleName":"Auto Shapes","eCategoryName":"Shapes"} }
,{ path: '/:theme/document-editor/web-layout.html', component: DOCXEditorweblayout, meta: {"eCompName":"DOCX Editor","eSampleName":"Web Layout","eCategoryName":"View"} }
,{ path: '/:theme/document-editor/ruler.html', component: DOCXEditorruler, meta: {"eCompName":"DOCX Editor","eSampleName":"Ruler","eCategoryName":"View"} }
,{ path: '/:theme/document-editor/heading-navigation.html', component: DOCXEditorheadingnavigation, meta: {"eCompName":"DOCX Editor","eSampleName":"Heading Navigation","eCategoryName":"View"} }
,{ path: '/:theme/document-editor/content-navigation.html', component: DOCXEditorcontentnavigation, meta: {"eCompName":"DOCX Editor","eSampleName":"Content Navigation","eCategoryName":"View"} }
,{ path: '/:theme/document-editor/character-formatting.html', component: DOCXEditorcharacterformatting, meta: {"eCompName":"DOCX Editor","eSampleName":"Character Formatting","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/paragraph-formatting.html', component: DOCXEditorparagraphformatting, meta: {"eCompName":"DOCX Editor","eSampleName":"Paragraph Formatting","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/styles.html', component: DOCXEditorstyles, meta: {"eCompName":"DOCX Editor","eSampleName":"Styles","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/bullets-and-numbering.html', component: DOCXEditorbulletsandnumbering, meta: {"eCompName":"DOCX Editor","eSampleName":"Bullets and Numbering","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/links-and-bookmarks.html', component: DOCXEditorlinksandbookmarks, meta: {"eCompName":"DOCX Editor","eSampleName":"Hyperlinks and Bookmarks","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/table-formatting.html', component: DOCXEditortableformatting, meta: {"eCompName":"DOCX Editor","eSampleName":"Table Formatting","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/section-formatting.html', component: DOCXEditorsectionformatting, meta: {"eCompName":"DOCX Editor","eSampleName":"Section Formatting","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/headers-and-footers.html', component: DOCXEditorheadersandfooters, meta: {"eCompName":"DOCX Editor","eSampleName":"Headers and Footers","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/form-fields.html', component: DOCXEditorformfields, meta: {"eCompName":"DOCX Editor","eSampleName":"Form Fields","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/multiple-columns.html', component: DOCXEditormultiplecolumns, meta: {"eCompName":"DOCX Editor","eSampleName":"Multiple Columns","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/insert-templates.html', component: DOCXEditorinserttemplates, meta: {"eCompName":"DOCX Editor","eSampleName":"Insert Templates","eCategoryName":"Editing Features"} }
,{ path: '/:theme/document-editor/chart.html', component: DOCXEditorchart, meta: {"eCompName":"DOCX Editor","eSampleName":"Chart Preservation","eCategoryName":"Charts"} }
];