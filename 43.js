(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[43],{

/***/ 14699
/*!************************************************!*\
  !*** ./projects/demo/src/app/app.component.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 51356);
/* harmony import */ var _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tmdjr/ngx-editor-js2 */ 97023);
/* harmony import */ var ngx_editor_js2_blockquotes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ngx-editor-js2-blockquotes */ 34485);
/* harmony import */ var ngx_editor_js2_codemirror__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ngx-editor-js2-codemirror */ 68691);
/* harmony import */ var ngx_editor_js2_image__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ngx-editor-js2-image */ 64980);
/* harmony import */ var ngx_editor_js2_mermaidjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ngx-editor-js2-mermaidjs */ 3381);
/* harmony import */ var ngx_editor_js2_mfe_loader__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ngx-editor-js2-mfe-loader */ 20175);
/* harmony import */ var ngx_editor_js2_panel__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ngx-editor-js2-panel */ 29607);
/* harmony import */ var ngx_editor_js2_pop_quiz__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ngx-editor-js2-pop-quiz */ 41380);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/icon */ 81836);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 44866);
/* harmony import */ var _illustrations__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./illustrations */ 97054);
/* harmony import */ var _samples__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./samples */ 28994);














const _forTrack0 = ($index, $item) => $item[0];
const _forTrack1 = ($index, $item) => $item.file;
function AppComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "option", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r3 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("value", option_r3[0])("selected", ctx_r3.theme() === option_r3[0]);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](option_r3[1]);
  }
}
function AppComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "img", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const layer_r5 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("inset", layer_r5.inset)("rotate", layer_r5.rotate);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", "workshop/" + ctx_r3.theme() + "/" + layer_r5.file + ".svg", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"]);
  }
}
function AppComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const name_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](name_r7);
  }
}
function AppComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function AppComponent_Conditional_36_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r8);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r3.restore());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "undo");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Restore previous");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function AppComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "Start writing in editor mode to see your lesson here.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function AppComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "ngx-editor-js2-viewer", 23);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("blocks", ctx_r3.preview())("customClients", ctx_r3.clients);
  }
}
const themes = {
  'academy-light': 'Academy · Light',
  'academy-dark': 'Academy · Dark',
  'rewind-light': 'Rewind · Light',
  'rewind-dark': 'Rewind · Dark'
};
const themeKey = 'ngx-editorjs2-demo-theme';
function initialTheme() {
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved && Object.hasOwn(themes, saved)) return saved;
  } catch {
    // Storage can be unavailable in embedded demos.
  }
  return 'academy-light';
}
let AppComponent = /*#__PURE__*/(() => {
  class AppComponent {
    clients = {
      NgxEditorJs2BlockquotesComponent: ngx_editor_js2_blockquotes__WEBPACK_IMPORTED_MODULE_2__.NgxEditorJs2BlockquotesClientComponent,
      NgxEditorJs2CodemirrorComponent: ngx_editor_js2_codemirror__WEBPACK_IMPORTED_MODULE_3__.NgxEditorJs2CodemirrorClientComponent,
      NgxEditorJs2ImageComponent: ngx_editor_js2_image__WEBPACK_IMPORTED_MODULE_4__.NgxEditorJs2ImageClientComponent,
      NgxEditorJs2MermaidjsComponent: ngx_editor_js2_mermaidjs__WEBPACK_IMPORTED_MODULE_5__.NgxEditorJs2MermaidjsClientComponent,
      NgxEditorJs2MfeLoaderComponent: ngx_editor_js2_mfe_loader__WEBPACK_IMPORTED_MODULE_6__.NgxEditorJs2MfeLoaderClientComponent,
      NgxEditorJs2PanelComponent: ngx_editor_js2_panel__WEBPACK_IMPORTED_MODULE_7__.NgxEditorJs2PanelClientComponent,
      NgxEditorJs2PopQuizComponent: ngx_editor_js2_pop_quiz__WEBPACK_IMPORTED_MODULE_8__.NgxEditorJs2PopQuizClientComponent
    };
    themes = Object.entries(themes);
    theme = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(initialTheme(), ...(ngDevMode ? [{
      debugName: "theme"
    }] : []));
    artwork = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => this.theme().startsWith('academy') ? _illustrations__WEBPACK_IMPORTED_MODULE_11__.illustrations.academy : _illustrations__WEBPACK_IMPORTED_MODULE_11__.illustrations.rewind, ...(ngDevMode ? [{
      debugName: "artwork"
    }] : []));
    samples = Object.keys(_samples__WEBPACK_IMPORTED_MODULE_12__.samples).filter(name => name !== 'Blank document');
    title = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)('Templates & bindings', ...(ngDevMode ? [{
      debugName: "title"
    }] : []));
    blocks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)((0,_samples__WEBPACK_IMPORTED_MODULE_12__.createDocument)(this.title()), ...(ngDevMode ? [{
      debugName: "blocks"
    }] : []));
    preview = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(this.blocks(), ...(ngDevMode ? [{
      debugName: "preview"
    }] : []));
    empty = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => this.preview().every(block => block.componentInstanceName === 'ParagraphBlockComponent' && !block.dataClean), ...(ngDevMode ? [{
      debugName: "empty"
    }] : []));
    learner = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(false, ...(ngDevMode ? [{
      debugName: "learner"
    }] : []));
    snapshot = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(0, ...(ngDevMode ? [{
      debugName: "snapshot"
    }] : []));
    previous = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(null, ...(ngDevMode ? [{
      debugName: "previous"
    }] : []));
    pending = 'download';
    constructor() {
      document.documentElement.dataset['ngxTheme'] = this.theme();
    }
    changeTheme(value) {
      if (!Object.hasOwn(themes, value)) return;
      this.theme.set(value);
      document.documentElement.dataset['ngxTheme'] = value;
      try {
        localStorage.setItem(themeKey, value);
      } catch {
        // The selection still applies for this session.
      }
    }
    loadSample(select) {
      const sample = this.samples.find(name => name === select.value);
      if (sample) this.request(sample);
      select.value = '';
    }
    request(action) {
      this.pending = action;
      this.snapshot.update(id => id + 1);
    }
    // Use the editor's immediate snapshot, even before its debounced preview updates.
    onSnapshot(source) {
      const action = this.pending;
      source.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.observeOn)(rxjs__WEBPACK_IMPORTED_MODULE_10__.asapScheduler)).subscribe(blocks => {
        if (action === 'download') {
          const url = URL.createObjectURL(new Blob([JSON.stringify(blocks, null, 2)], {
            type: 'application/json'
          }));
          const link = document.createElement('a');
          link.href = url;
          link.download = 'lesson.json';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          return;
        }
        this.previous.set({
          title: this.title(),
          blocks
        });
        this.open(action, (0,_samples__WEBPACK_IMPORTED_MODULE_12__.createDocument)(action));
      });
    }
    restore() {
      const previous = this.previous();
      if (previous) {
        this.open(previous.title, previous.blocks);
        this.previous.set(null);
      }
    }
    open(title, blocks) {
      this.title.set(title);
      this.blocks.set(blocks);
      this.preview.set(blocks);
      this.learner.set(false);
    }
    static ɵfac = function AppComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AppComponent)();
    };
    static ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: AppComponent,
      selectors: [["app-root"]],
      decls: 64,
      vars: 9,
      consts: [["palette", ""], ["sample", ""], [1, "brand", 2, "--brand", "url('workshop/launch.svg')"], ["aria-hidden", "true"], [1, "tools"], [1, "tag"], ["aria-label", "Workshop theme", 3, "change"], [3, "value", "selected"], ["href", "https://github.com/Ba5ik7/ngx-editor-js2-blocks", "target", "_blank", "rel", "noopener"], [1, "intro"], ["aria-hidden", "true", 1, "art"], [3, "inset", "rotate"], [1, "actions"], ["aria-label", "Load sample", 3, "change"], ["value", "", "disabled", "", "selected", ""], ["type", "button", 3, "click"], ["type", "button"], ["type", "button", 1, "download", 3, "click"], ["role", "group", "aria-label", "Document view", 1, "switch"], [1, "workspace"], ["aria-labelledby", "read"], ["id", "read"], [1, "empty"], [3, "blocks", "customClients"], ["aria-labelledby", "edit"], ["id", "edit"], [3, "blocksRequested", "formChanged", "blocks", "requestBlocks"], ["alt", "", 3, "src"]],
      template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "header")(1, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "span", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Ngx Workshop ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 4)(5, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Ngx-Editorjs2 Blocks");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "select", 6, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("change", function AppComponent_Template_select_change_7_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            const palette_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](8);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.changeTheme(palette_r2.value));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](9, AppComponent_For_10_Template, 2, 3, "option", 7, _forTrack0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "a", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "GitHub ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "north_east");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "main")(16, "div", 9)(17, "div")(18, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "Edit the lesson, apply a diagram change or try the quiz in the learner view.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](23, AppComponent_For_24_Template, 2, 5, "span", 11, _forTrack1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 12)(26, "select", 13, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("change", function AppComponent_Template_select_change_26_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            const sample_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](27);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.loadSample(sample_r6));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "Load sample");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](30, AppComponent_For_31_Template, 2, 1, "option", null, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterTrackByIdentity"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function AppComponent_Template_button_click_32_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.request("Blank document"));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, "delete_outline");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "Clear ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](36, AppComponent_Conditional_36_Template, 4, 0, "button", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "button", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function AppComponent_Template_button_click_37_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.request("download"));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](38, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](39, "download");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](40, "Save JSON ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "div", 18)(42, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function AppComponent_Template_button_click_42_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.learner.set(false));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](43, " Editor mode ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function AppComponent_Template_button_click_44_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.learner.set(true));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](45, " Read only ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](46, "div", 19)(47, "section", 20)(48, "h2", 21)(49, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](50, "menu_book");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](51, "Read only ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](53, "Learner");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](54, AppComponent_Conditional_54_Template, 2, 0, "p", 22)(55, AppComponent_Conditional_55_Template, 1, 2, "ngx-editor-js2-viewer", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "section", 24)(57, "h2", 25)(58, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](59, "edit");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](60, "Editor mode ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](61, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](62, "Author");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](63, "ngx-editor-js2", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("blocksRequested", function AppComponent_Template_ngx_editor_js2_blocksRequested_63_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onSnapshot($event));
          })("formChanged", function AppComponent_Template_ngx_editor_js2_formChanged_63_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.preview.set($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx.themes);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.title());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx.artwork());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx.samples);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx.previous() ? 36 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-pressed", !ctx.learner());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-pressed", ctx.learner());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("show-learner", ctx.learner());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx.empty() ? 54 : 55);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("blocks", ctx.blocks())("requestBlocks", ctx.snapshot());
        }
      },
      dependencies: [_angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIcon, _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_1__.NgxEditorJs2Component, _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_1__.NgxEditorJs2ViewerComponent],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  max-width: 2176px;\n  margin: auto;\n  padding: 0 clamp(14px, 3.3vw, 76px) 64px;\n  --edge: var(--ngx-rule-width) solid var(--ngx-color-border);\n}\n\nheader[_ngcontent-%COMP%], \n.brand[_ngcontent-%COMP%], \n.tools[_ngcontent-%COMP%], \n.intro[_ngcontent-%COMP%], \n.actions[_ngcontent-%COMP%], \nh2[_ngcontent-%COMP%], \na[_ngcontent-%COMP%], \nbutton[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\nheader[_ngcontent-%COMP%], \n.intro[_ngcontent-%COMP%] {\n  justify-content: space-between;\n}\n\nheader[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  padding-block: clamp(16px, 2vw, 36px);\n  border-bottom: var(--edge);\n}\n\n.brand[_ngcontent-%COMP%] {\n  font-size: clamp(20px, 1.5vw, 28px);\n  letter-spacing: -0.04em;\n  font-weight: 700;\n}\n.brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 33px;\n  background: var(--ngx-color-primary);\n  -webkit-mask: var(--brand) center/contain no-repeat;\n          mask: var(--brand) center/contain no-repeat;\n}\n\n.tag[_ngcontent-%COMP%] {\n  text-transform: uppercase;\n  font: 500 14px/1.4 var(--ngx-font-mono);\n  letter-spacing: 0.07em;\n}\n\n.tools[_ngcontent-%COMP%], \n.actions[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n}\n\na[_ngcontent-%COMP%], \nbutton[_ngcontent-%COMP%], \nselect[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  gap: 7px;\n  min-height: 44px;\n  font: 600 15px/1.4 var(--ngx-font-body);\n  color: inherit;\n  cursor: pointer;\n}\na[_ngcontent-%COMP%]:focus-visible, \nbutton[_ngcontent-%COMP%]:focus-visible, \nselect[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid var(--ngx-color-primary);\n  outline-offset: 3px;\n}\n\na[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: var(--ngx-color-secondary);\n}\na[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\na[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \nbutton[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n\nbutton[_ngcontent-%COMP%], \nselect[_ngcontent-%COMP%] {\n  padding: 8px 14px;\n  border: var(--edge);\n  border-radius: var(--ngx-radius);\n  background: var(--ngx-color-surface);\n}\nbutton[_ngcontent-%COMP%]:hover, \nselect[_ngcontent-%COMP%]:hover {\n  background: var(--ngx-color-surface-low);\n  border-color: var(--ngx-color-primary);\n}\n\n.intro[_ngcontent-%COMP%] {\n  padding-block: clamp(24px, 2.5vw, 44px);\n}\n\nh1[_ngcontent-%COMP%] {\n  margin: 0;\n  font: 400 clamp(2.25rem, 4.2vw, 4rem)/1.12 var(--ngx-font-heading);\n  letter-spacing: -0.025em;\n  overflow-wrap: anywhere;\n}\n\np[_ngcontent-%COMP%] {\n  color: var(--ngx-color-muted);\n  line-height: 1.6;\n  margin: 14px 0 0;\n  max-width: 58ch;\n  font-size: clamp(1rem, 1.2vw, 1.25rem);\n}\n\n.art[_ngcontent-%COMP%] {\n  position: relative;\n  flex: none;\n  width: clamp(160px, 15vw, 256px);\n  aspect-ratio: 580/460;\n  margin-right: 4%;\n}\n.art[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n}\n.art[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n}\n\n.actions[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n\n.download[_ngcontent-%COMP%] {\n  margin-left: auto;\n  border: var(--ngx-action-border, 1px solid transparent);\n  background: var(--ngx-color-action);\n  color: var(--ngx-color-on-action);\n  box-shadow: var(--ngx-depth);\n}\n.download[_ngcontent-%COMP%]:hover {\n  background: var(--ngx-color-action-hover);\n}\n\n.workspace[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: clamp(22px, 2.4vw, 56px);\n}\n\nsection[_ngcontent-%COMP%] {\n  --pad: clamp(16px, 2.25vw, 52px);\n  min-width: 0;\n  background: var(--ngx-color-surface);\n  border: var(--edge);\n  box-shadow: var(--ngx-depth);\n  border-radius: var(--ngx-radius);\n  padding: 0 var(--pad) var(--pad);\n}\n\nh2[_ngcontent-%COMP%] {\n  margin: 0 calc(-1 * var(--pad)) var(--pad);\n  padding: clamp(16px, 1.4vw, 28px) var(--pad);\n  border-radius: calc(var(--ngx-radius) - var(--ngx-rule-width)) calc(var(--ngx-radius) - var(--ngx-rule-width)) 0 0;\n  border-bottom: var(--edge);\n  font: 600 clamp(20px, 1.5vw, 26px)/1.35 var(--ngx-font-body);\n  background: var(--ngx-color-mint);\n}\nh2[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n\nsection[_ngcontent-%COMP%]    + section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  background: var(--ngx-color-tint);\n}\n\n[data-ngx-theme=rewind-dark][_nghost-%COMP%]   h2[_ngcontent-%COMP%], [data-ngx-theme=rewind-dark]   [_nghost-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ngx-color-deep);\n}\n\n.switch[_ngcontent-%COMP%] {\n  display: none;\n}\n\n@media (max-width: 1050px) {\n  .tools[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .workspace[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .workspace[_ngcontent-%COMP%]:not(.show-learner)   section[_ngcontent-%COMP%]:first-child, \n   .show-learner[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]:last-child {\n    display: none;\n  }\n  .switch[_ngcontent-%COMP%] {\n    display: flex;\n    gap: 8px;\n    margin-bottom: 16px;\n  }\n  .switch[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n  }\n  .switch[_ngcontent-%COMP%]   [aria-pressed=true][_ngcontent-%COMP%] {\n    color: var(--ngx-color-on-primary);\n    background: var(--ngx-color-primary);\n  }\n}\n@media (max-width: 620px) {\n  .art[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .tools[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: space-between;\n  }\n  .actions[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n  .download[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n  button[_ngcontent-%COMP%], \n   select[_ngcontent-%COMP%] {\n    padding-inline: 10px;\n  }\n  h2[_ngcontent-%COMP%] {\n    gap: 6px;\n  }\n  .tag[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3Byb2plY3RzL2RlbW8vc3JjL2FwcC9hcHAuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxjQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0VBQ0Esd0NBQUE7RUFDQSwyREFBQTtBQUNGOztBQUNBOzs7Ozs7OztFQVFFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7QUFFRjs7QUFBQTs7RUFFRSw4QkFBQTtBQUdGOztBQURBO0VBQ0UsZUFBQTtFQUNBLHFDQUFBO0VBQ0EsMEJBQUE7QUFJRjs7QUFGQTtFQUNFLG1DQUFBO0VBQ0EsdUJBQUE7RUFDQSxnQkFBQTtBQUtGO0FBSkU7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLG9DQUFBO0VBQ0EsbURBQUE7VUFBQSwyQ0FBQTtBQU1KOztBQUhBO0VBQ0UseUJBQUE7RUFDQSx1Q0FBQTtFQUNBLHNCQUFBO0FBTUY7O0FBSkE7O0VBRUUsZUFBQTtBQU9GOztBQUxBOzs7RUFHRSxzQkFBQTtFQUNBLFFBQUE7RUFDQSxnQkFBQTtFQUNBLHVDQUFBO0VBQ0EsY0FBQTtFQUNBLGVBQUE7QUFRRjtBQVBFOzs7RUFDRSwyQ0FBQTtFQUNBLG1CQUFBO0FBV0o7O0FBUkE7RUFDRSxxQkFBQTtFQUNBLGlDQUFBO0FBV0Y7QUFWRTtFQUNFLDBCQUFBO0FBWUo7O0FBVEE7O0VBRUUsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBWUY7O0FBVkE7O0VBRUUsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLGdDQUFBO0VBQ0Esb0NBQUE7QUFhRjtBQVpFOztFQUNFLHdDQUFBO0VBQ0Esc0NBQUE7QUFlSjs7QUFaQTtFQUNFLHVDQUFBO0FBZUY7O0FBYkE7RUFDRSxTQUFBO0VBQ0Esa0VBQUE7RUFDQSx3QkFBQTtFQUNBLHVCQUFBO0FBZ0JGOztBQWRBO0VBQ0UsNkJBQUE7RUFDQSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLHNDQUFBO0FBaUJGOztBQWZBO0VBQ0Usa0JBQUE7RUFDQSxVQUFBO0VBQ0EsZ0NBQUE7RUFDQSxxQkFBQTtFQUNBLGdCQUFBO0FBa0JGO0FBakJFO0VBQ0Usa0JBQUE7QUFtQko7QUFqQkU7RUFDRSxXQUFBO0VBQ0EsWUFBQTtBQW1CSjs7QUFoQkE7RUFDRSxtQkFBQTtBQW1CRjs7QUFqQkE7RUFDRSxpQkFBQTtFQUNBLHVEQUFBO0VBQ0EsbUNBQUE7RUFDQSxpQ0FBQTtFQUNBLDRCQUFBO0FBb0JGO0FBbkJFO0VBQ0UseUNBQUE7QUFxQko7O0FBbEJBO0VBQ0UsYUFBQTtFQUNBLGdEQUFBO0VBQ0EsNkJBQUE7QUFxQkY7O0FBbkJBO0VBQ0UsZ0NBQUE7RUFDQSxZQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsZ0NBQUE7RUFDQSxnQ0FBQTtBQXNCRjs7QUFwQkE7RUFDRSwwQ0FBQTtFQUNBLDRDQUFBO0VBQ0Esa0hBQUE7RUFFQSwwQkFBQTtFQUNBLDREQUFBO0VBQ0EsaUNBQUE7QUFzQkY7QUFyQkU7RUFDRSxpQkFBQTtBQXVCSjs7QUFwQkE7RUFDRSxpQ0FBQTtBQXVCRjs7QUFyQkE7RUFDRSw0QkFBQTtBQXdCRjs7QUF0QkE7RUFDRSxhQUFBO0FBeUJGOztBQXZCQTtFQUNFO0lBQ0UsYUFBQTtFQTBCRjtFQXhCQTtJQUNFLHFDQUFBO0VBMEJGO0VBeEJBOztJQUVFLGFBQUE7RUEwQkY7RUF4QkE7SUFDRSxhQUFBO0lBQ0EsUUFBQTtJQUNBLG1CQUFBO0VBMEJGO0VBekJFO0lBQ0UsT0FBQTtJQUNBLHVCQUFBO0VBMkJKO0VBekJFO0lBQ0Usa0NBQUE7SUFDQSxvQ0FBQTtFQTJCSjtBQUNGO0FBeEJBO0VBQ0U7SUFDRSxhQUFBO0VBMEJGO0VBeEJBO0lBQ0UsV0FBQTtJQUNBLDhCQUFBO0VBMEJGO0VBeEJBO0lBQ0UsUUFBQTtFQTBCRjtFQXhCQTtJQUNFLGNBQUE7RUEwQkY7RUF4QkE7O0lBRUUsb0JBQUE7RUEwQkY7RUF4QkE7SUFDRSxRQUFBO0VBMEJGO0VBeEJBO0lBQ0UsZUFBQTtFQTBCRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICBkaXNwbGF5OiBibG9jaztcbiAgbWF4LXdpZHRoOiAyMTc2cHg7XG4gIG1hcmdpbjogYXV0bztcbiAgcGFkZGluZzogMCBjbGFtcCgxNHB4LCAzLjN2dywgNzZweCkgNjRweDtcbiAgLS1lZGdlOiB2YXIoLS1uZ3gtcnVsZS13aWR0aCkgc29saWQgdmFyKC0tbmd4LWNvbG9yLWJvcmRlcik7XG59XG5oZWFkZXIsXG4uYnJhbmQsXG4udG9vbHMsXG4uaW50cm8sXG4uYWN0aW9ucyxcbmgyLFxuYSxcbmJ1dHRvbiB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMTJweDtcbn1cbmhlYWRlcixcbi5pbnRybyB7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cbmhlYWRlciB7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgcGFkZGluZy1ibG9jazogY2xhbXAoMTZweCwgMnZ3LCAzNnB4KTtcbiAgYm9yZGVyLWJvdHRvbTogdmFyKC0tZWRnZSk7XG59XG4uYnJhbmQge1xuICBmb250LXNpemU6IGNsYW1wKDIwcHgsIDEuNXZ3LCAyOHB4KTtcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjA0ZW07XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIHNwYW4ge1xuICAgIHdpZHRoOiA1MHB4O1xuICAgIGhlaWdodDogMzNweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1uZ3gtY29sb3ItcHJpbWFyeSk7XG4gICAgbWFzazogdmFyKC0tYnJhbmQpIGNlbnRlciAvIGNvbnRhaW4gbm8tcmVwZWF0O1xuICB9XG59XG4udGFnIHtcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgZm9udDogNTAwIDE0cHgvMS40IHZhcigtLW5neC1mb250LW1vbm8pO1xuICBsZXR0ZXItc3BhY2luZzogMC4wN2VtO1xufVxuLnRvb2xzLFxuLmFjdGlvbnMge1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5hLFxuYnV0dG9uLFxuc2VsZWN0IHtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgZ2FwOiA3cHg7XG4gIG1pbi1oZWlnaHQ6IDQ0cHg7XG4gIGZvbnQ6IDYwMCAxNXB4LzEuNCB2YXIoLS1uZ3gtZm9udC1ib2R5KTtcbiAgY29sb3I6IGluaGVyaXQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgJjpmb2N1cy12aXNpYmxlIHtcbiAgICBvdXRsaW5lOiAzcHggc29saWQgdmFyKC0tbmd4LWNvbG9yLXByaW1hcnkpO1xuICAgIG91dGxpbmUtb2Zmc2V0OiAzcHg7XG4gIH1cbn1cbmEge1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gIGNvbG9yOiB2YXIoLS1uZ3gtY29sb3Itc2Vjb25kYXJ5KTtcbiAgJjpob3ZlciB7XG4gICAgdGV4dC1kZWNvcmF0aW9uOiB1bmRlcmxpbmU7XG4gIH1cbn1cbmEgbWF0LWljb24sXG5idXR0b24gbWF0LWljb24ge1xuICBmb250LXNpemU6IDIwcHg7XG4gIHdpZHRoOiAyMHB4O1xuICBoZWlnaHQ6IDIwcHg7XG59XG5idXR0b24sXG5zZWxlY3Qge1xuICBwYWRkaW5nOiA4cHggMTRweDtcbiAgYm9yZGVyOiB2YXIoLS1lZGdlKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tbmd4LXJhZGl1cyk7XG4gIGJhY2tncm91bmQ6IHZhcigtLW5neC1jb2xvci1zdXJmYWNlKTtcbiAgJjpob3ZlciB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tbmd4LWNvbG9yLXN1cmZhY2UtbG93KTtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLW5neC1jb2xvci1wcmltYXJ5KTtcbiAgfVxufVxuLmludHJvIHtcbiAgcGFkZGluZy1ibG9jazogY2xhbXAoMjRweCwgMi41dncsIDQ0cHgpO1xufVxuaDEge1xuICBtYXJnaW46IDA7XG4gIGZvbnQ6IDQwMCBjbGFtcCgyLjI1cmVtLCA0LjJ2dywgNHJlbSkgLyAxLjEyIHZhcigtLW5neC1mb250LWhlYWRpbmcpO1xuICBsZXR0ZXItc3BhY2luZzogLTAuMDI1ZW07XG4gIG92ZXJmbG93LXdyYXA6IGFueXdoZXJlO1xufVxucCB7XG4gIGNvbG9yOiB2YXIoLS1uZ3gtY29sb3ItbXV0ZWQpO1xuICBsaW5lLWhlaWdodDogMS42O1xuICBtYXJnaW46IDE0cHggMCAwO1xuICBtYXgtd2lkdGg6IDU4Y2g7XG4gIGZvbnQtc2l6ZTogY2xhbXAoMXJlbSwgMS4ydncsIDEuMjVyZW0pO1xufVxuLmFydCB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZmxleDogbm9uZTtcbiAgd2lkdGg6IGNsYW1wKDE2MHB4LCAxNXZ3LCAyNTZweCk7XG4gIGFzcGVjdC1yYXRpbzogNTgwIC8gNDYwO1xuICBtYXJnaW4tcmlnaHQ6IDQlO1xuICBzcGFuIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIH1cbiAgaW1nIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDEwMCU7XG4gIH1cbn1cbi5hY3Rpb25zIHtcbiAgbWFyZ2luLWJvdHRvbTogMjRweDtcbn1cbi5kb3dubG9hZCB7XG4gIG1hcmdpbi1sZWZ0OiBhdXRvO1xuICBib3JkZXI6IHZhcigtLW5neC1hY3Rpb24tYm9yZGVyLCAxcHggc29saWQgdHJhbnNwYXJlbnQpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1uZ3gtY29sb3ItYWN0aW9uKTtcbiAgY29sb3I6IHZhcigtLW5neC1jb2xvci1vbi1hY3Rpb24pO1xuICBib3gtc2hhZG93OiB2YXIoLS1uZ3gtZGVwdGgpO1xuICAmOmhvdmVyIHtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1uZ3gtY29sb3ItYWN0aW9uLWhvdmVyKTtcbiAgfVxufVxuLndvcmtzcGFjZSB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKTtcbiAgZ2FwOiBjbGFtcCgyMnB4LCAyLjR2dywgNTZweCk7XG59XG5zZWN0aW9uIHtcbiAgLS1wYWQ6IGNsYW1wKDE2cHgsIDIuMjV2dywgNTJweCk7XG4gIG1pbi13aWR0aDogMDtcbiAgYmFja2dyb3VuZDogdmFyKC0tbmd4LWNvbG9yLXN1cmZhY2UpO1xuICBib3JkZXI6IHZhcigtLWVkZ2UpO1xuICBib3gtc2hhZG93OiB2YXIoLS1uZ3gtZGVwdGgpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1uZ3gtcmFkaXVzKTtcbiAgcGFkZGluZzogMCB2YXIoLS1wYWQpIHZhcigtLXBhZCk7XG59XG5oMiB7XG4gIG1hcmdpbjogMCBjYWxjKC0xICogdmFyKC0tcGFkKSkgdmFyKC0tcGFkKTtcbiAgcGFkZGluZzogY2xhbXAoMTZweCwgMS40dncsIDI4cHgpIHZhcigtLXBhZCk7XG4gIGJvcmRlci1yYWRpdXM6IGNhbGModmFyKC0tbmd4LXJhZGl1cykgLSB2YXIoLS1uZ3gtcnVsZS13aWR0aCkpXG4gICAgY2FsYyh2YXIoLS1uZ3gtcmFkaXVzKSAtIHZhcigtLW5neC1ydWxlLXdpZHRoKSkgMCAwO1xuICBib3JkZXItYm90dG9tOiB2YXIoLS1lZGdlKTtcbiAgZm9udDogNjAwIGNsYW1wKDIwcHgsIDEuNXZ3LCAyNnB4KSAvIDEuMzUgdmFyKC0tbmd4LWZvbnQtYm9keSk7XG4gIGJhY2tncm91bmQ6IHZhcigtLW5neC1jb2xvci1taW50KTtcbiAgLnRhZyB7XG4gICAgbWFyZ2luLWxlZnQ6IGF1dG87XG4gIH1cbn1cbnNlY3Rpb24gKyBzZWN0aW9uIGgyIHtcbiAgYmFja2dyb3VuZDogdmFyKC0tbmd4LWNvbG9yLXRpbnQpO1xufVxuOmhvc3QtY29udGV4dChbZGF0YS1uZ3gtdGhlbWU9J3Jld2luZC1kYXJrJ10pIGgyIHtcbiAgY29sb3I6IHZhcigtLW5neC1jb2xvci1kZWVwKTtcbn1cbi5zd2l0Y2gge1xuICBkaXNwbGF5OiBub25lO1xufVxuQG1lZGlhIChtYXgtd2lkdGg6IDEwNTBweCkge1xuICAudG9vbHMgLnRhZyB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuICAud29ya3NwYWNlIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IG1pbm1heCgwLCAxZnIpO1xuICB9XG4gIC53b3Jrc3BhY2U6bm90KC5zaG93LWxlYXJuZXIpIHNlY3Rpb246Zmlyc3QtY2hpbGQsXG4gIC5zaG93LWxlYXJuZXIgc2VjdGlvbjpsYXN0LWNoaWxkIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG4gIC5zd2l0Y2gge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZ2FwOiA4cHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMTZweDtcbiAgICBidXR0b24ge1xuICAgICAgZmxleDogMTtcbiAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIH1cbiAgICBbYXJpYS1wcmVzc2VkPSd0cnVlJ10ge1xuICAgICAgY29sb3I6IHZhcigtLW5neC1jb2xvci1vbi1wcmltYXJ5KTtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLW5neC1jb2xvci1wcmltYXJ5KTtcbiAgICB9XG4gIH1cbn1cbkBtZWRpYSAobWF4LXdpZHRoOiA2MjBweCkge1xuICAuYXJ0IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG4gIC50b29scyB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICB9XG4gIC5hY3Rpb25zIHtcbiAgICBnYXA6IDhweDtcbiAgfVxuICAuZG93bmxvYWQge1xuICAgIG1hcmdpbi1sZWZ0OiAwO1xuICB9XG4gIGJ1dHRvbixcbiAgc2VsZWN0IHtcbiAgICBwYWRkaW5nLWlubGluZTogMTBweDtcbiAgfVxuICBoMiB7XG4gICAgZ2FwOiA2cHg7XG4gIH1cbiAgLnRhZyB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
  return AppComponent;
})();

/***/ },

/***/ 50332
/*!*********************************************!*\
  !*** ./projects/demo/src/app/app.config.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   appConfig: () => (/* binding */ appConfig)
/* harmony export */ });
/* harmony import */ var _angular_platform_browser_animations_async__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser/animations/async */ 94812);
/* harmony import */ var _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tmdjr/ngx-editor-js2 */ 97023);
/* harmony import */ var ngx_editor_js2_blockquotes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ngx-editor-js2-blockquotes */ 34485);
/* harmony import */ var ngx_editor_js2_codemirror__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ngx-editor-js2-codemirror */ 68691);
/* harmony import */ var ngx_editor_js2_image__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ngx-editor-js2-image */ 64980);
/* harmony import */ var ngx_editor_js2_mermaidjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ngx-editor-js2-mermaidjs */ 3381);
/* harmony import */ var ngx_editor_js2_mfe_loader__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ngx-editor-js2-mfe-loader */ 20175);
/* harmony import */ var ngx_editor_js2_panel__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ngx-editor-js2-panel */ 29607);
/* harmony import */ var ngx_editor_js2_pop_quiz__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ngx-editor-js2-pop-quiz */ 41380);


// Imports are for debugging purposes only
// Use @tmdjr/**







const appConfig = {
  providers: [(0,_angular_platform_browser_animations_async__WEBPACK_IMPORTED_MODULE_0__.provideAnimationsAsync)(), {
    provide: _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_1__.NGX_EDITORJS_OPTIONS,
    useValue: {
      consumerSupportedBlocks: [{
        name: 'MermaidJs',
        component: ngx_editor_js2_mermaidjs__WEBPACK_IMPORTED_MODULE_5__.NgxEditorJs2MermaidjsComponent,
        componentInstanceName: 'NgxEditorJs2MermaidjsComponent'
      }, {
        name: 'Panel',
        component: ngx_editor_js2_panel__WEBPACK_IMPORTED_MODULE_7__.NgxEditorJs2PanelComponent,
        componentInstanceName: 'NgxEditorJs2PanelComponent'
      }, {
        name: 'Image',
        component: ngx_editor_js2_image__WEBPACK_IMPORTED_MODULE_4__.NgxEditorJs2ImageComponent,
        componentInstanceName: 'NgxEditorJs2ImageComponent'
      }, {
        name: 'Blockquote',
        component: ngx_editor_js2_blockquotes__WEBPACK_IMPORTED_MODULE_2__.NgxEditorJs2BlockquotesComponent,
        componentInstanceName: 'NgxEditorJs2BlockquotesComponent'
      }, {
        name: 'Codemirror',
        component: ngx_editor_js2_codemirror__WEBPACK_IMPORTED_MODULE_3__.NgxEditorJs2CodemirrorComponent,
        componentInstanceName: 'NgxEditorJs2CodemirrorComponent'
      }, {
        name: 'Pop Quiz',
        component: ngx_editor_js2_pop_quiz__WEBPACK_IMPORTED_MODULE_8__.NgxEditorJs2PopQuizComponent,
        componentInstanceName: 'NgxEditorJs2PopQuizComponent'
      }, {
        name: 'MFE Loader',
        component: ngx_editor_js2_mfe_loader__WEBPACK_IMPORTED_MODULE_6__.NgxEditorJs2MfeLoaderComponent,
        componentInstanceName: 'NgxEditorJs2MfeLoaderComponent'
      }]
    }
  }]
};

/***/ },

/***/ 97054
/*!************************************************!*\
  !*** ./projects/demo/src/app/illustrations.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   illustrations: () => (/* binding */ illustrations)
/* harmony export */ });
const illustrations = {
  academy: [{
    file: 'flight-trail',
    inset: '13.04% 47.052% 53.242% 17.742%'
  }, {
    file: 'lower-hardcover',
    inset: '63.097% 11.937% 7.019% 14.177%'
  }, {
    file: 'upper-hardcover',
    inset: '56.798% 10.038% 12.899% 11.768%'
  }, {
    file: 'open-book-binding',
    inset: '51.39% 12.445% 19.304% 11.065%'
  }, {
    file: 'left-page',
    inset: '47.209% 50.571% 25.069% 11.951%'
  }, {
    file: 'right-page',
    inset: '47.619% 13.849% 25.069% 49.189%'
  }, {
    file: 'lifting-page',
    inset: '30.077% 33.648% 26.377% 49.198%'
  }, {
    file: 'paper-airplane',
    inset: '12.656% 16.582% 58.956% 41.412%'
  }],
  rewind: [{
    file: 'surrounding-lightning',
    inset: '7.609% 73.102% 58.049% 9.822%'
  }, {
    file: 'checkerboard-patch',
    inset: '11.252% 9.548% 63.42% 70.541%',
    rotate: '14deg'
  }, {
    file: 'memphis-accents',
    inset: '4.775% 3.454% 8.088% 3.373%'
  }, {
    file: 'stars',
    inset: '4.028% 3.363% 17.498% 4.913%'
  }, {
    file: 'computer-foot',
    inset: '62.198% 35.067% 26.278% 37.347%',
    rotate: '-8deg'
  }, {
    file: 'computer-case',
    inset: '12.475% 26.698% 32.305% 26.408%',
    rotate: '-8deg'
  }, {
    file: 'screen',
    inset: '18.783% 39.207% 50.563% 29.587%',
    rotate: '-8deg'
  }, {
    file: 'front-controls',
    inset: '51.921% 38.049% 42.637% 32.044%',
    rotate: '-8deg'
  }, {
    file: 'keyboard-cable',
    inset: '64.783% 29.588% 23.913% 57.418%'
  }, {
    file: 'keyboard',
    inset: '72.221% 32.484% 11.251% 21.484%',
    rotate: '-8deg'
  }, {
    file: 'floppy-disk',
    inset: '58.256% 11.046% 14.346% 68.086%',
    rotate: '13deg'
  }, {
    file: 'foreground-sparkles',
    inset: '58.694% 34.993% 2.824% 19.738%'
  }]
};

/***/ },

/***/ 28994
/*!******************************************!*\
  !*** ./projects/demo/src/app/samples.ts ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createDocument: () => (/* binding */ createDocument),
/* harmony export */   samples: () => (/* binding */ samples)
/* harmony export */ });
const lesson = [['HeaderBlockComponent', 'h2', 'From component to screen'], ['ParagraphBlockComponent', 'medium', 'Text interpolation displays a component value in the template. When the value changes, Angular updates the text that the learner sees.'], ['NgxEditorJs2CodemirrorComponent', 'typescript', "export class CourseCard {\n  title = 'Learn Angular';\n}"], ['NgxEditorJs2MermaidjsComponent', 'center', 'flowchart LR\n  A[Component] --> B[Template] --> C[Browser]'], ['NgxEditorJs2PanelComponent', 'tip', 'Use double braces to display a value. For example, {{ title }} reads the title property.'], ['NgxEditorJs2PopQuizComponent', 'display-large', JSON.stringify({
  question: 'Which expression displays the course title?',
  choices: [{
    value: '{{ title }}'
  }, {
    value: '(click)="title"'
  }, {
    value: '[title]="title"'
  }],
  answer: '{{ title }}',
  correctResponse: 'Correct. Interpolation displays the value of title.',
  incorrectResponse: 'Try again. Double braces display a value as text.'
})], ['NgxEditorJs2BlockquotesComponent', 'display-small', 'A template describes what to show.<br>The component supplies the values.'], ['NgxEditorJs2ImageComponent', 'center', JSON.stringify({
  url: 'workshop/academy-light/paper-airplane.svg',
  title: 'Blue paper airplane'
})]];
const alternate = [['HeaderBlockComponent', 'h2', 'Embedded content'], ['NgxEditorJs2PanelComponent', 'info', 'Use a trusted remote in the editor. The learner view shows a fallback until the host provides a resolver.'], ['NgxEditorJs2MfeLoaderComponent', 'display-large', ''], ['HeaderBlockComponent', 'h2', 'Image settings'], ['ParagraphBlockComponent', 'medium', 'Add an image URL and description, then save to replace the placeholder.'], ['NgxEditorJs2ImageComponent', 'center', '']];
const samples = {
  'Templates & bindings': lesson,
  'Media & embeds': alternate,
  'Blank document': [['ParagraphBlockComponent', 'medium', '']]
};
function createDocument(name) {
  return samples[name].map(([componentInstanceName, savedAction, dataClean], sortIndex) => ({
    blockId: name.replace(/[^a-z]/gi, '') + '-' + sortIndex,
    sortIndex,
    componentInstanceName,
    savedAction,
    dataClean
  }));
}

/***/ },

/***/ 43
/*!****************************************!*\
  !*** ./projects/demo/src/bootstrap.ts ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 51356);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser */ 2649);
/* harmony import */ var _app_app_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.component */ 14699);
/* harmony import */ var _app_app_config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/app.config */ 50332);




(0,_angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__.bootstrapApplication)(_app_app_component__WEBPACK_IMPORTED_MODULE_2__.AppComponent, {
  ..._app_app_config__WEBPACK_IMPORTED_MODULE_3__.appConfig,
  providers: [(0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.provideZonelessChangeDetection)(), ..._app_app_config__WEBPACK_IMPORTED_MODULE_3__.appConfig.providers]
}).catch(err => console.error(err));

/***/ },

/***/ 97023
/*!*****************************************************!*\
  !*** ./dist/workshop-core/tmdjr-ngx-editor-js2.mjs ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AutofocusDirective: () => (/* binding */ AutofocusDirective),
/* harmony export */   CleanPasteDataDirective: () => (/* binding */ CleanPasteDataDirective),
/* harmony export */   ControlAccessorDirective: () => (/* binding */ ControlAccessorDirective),
/* harmony export */   HeaderBlockClientComponent: () => (/* binding */ HeaderBlockClientComponent),
/* harmony export */   NGX_EDITORJS_OPTIONS: () => (/* binding */ NGX_EDITORJS_OPTIONS),
/* harmony export */   NgxEditorJs2Component: () => (/* binding */ NgxEditorJs2Component),
/* harmony export */   NgxEditorJs2Service: () => (/* binding */ NgxEditorJs2Service),
/* harmony export */   NgxEditorJs2ViewerComponent: () => (/* binding */ NgxEditorJs2ViewerComponent),
/* harmony export */   ParagraphBlockClientComponent: () => (/* binding */ ParagraphBlockClientComponent),
/* harmony export */   ToolbarFabDirective: () => (/* binding */ ToolbarFabDirective)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 51356);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser */ 2649);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 14332);
/* harmony import */ var _angular_core_rxjs_interop__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core/rxjs-interop */ 51404);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 44866);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/icon */ 81836);
/* harmony import */ var _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/cdk/drag-drop */ 8778);
/* harmony import */ var _angular_cdk_overlay__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/cdk/overlay */ 20026);
/* harmony import */ var _angular_cdk_a11y__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/cdk/a11y */ 45562);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 11674);
/* harmony import */ var _angular_cdk_portal__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/cdk/portal */ 5978);
















const _c0 = ["search"];
const _forTrack0 = ($index, $item) => $item.componentInstanceName;
function ToolbarBlocksComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarBlocksComponent_For_11_Template_button_click_0_listener() {
      const block_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.addBlockEmitter.emit(block_r4.component));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const block_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](block_r4.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("", block_r4.label, " ");
  }
}
function ToolbarBlocksComponent_ForEmpty_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "No matching blocks");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
const _c1 = ["add"];
const _forTrack1 = ($index, $item) => $item.action;
const _forTrack2 = ($index, $item) => $item[0];
function ToolbarComponent_Conditional_9_Conditional_2_For_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "option", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("value", option_r6.action)("selected", ctx_r4.selected() === option_r6.action);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r4.describe(option_r6), " ");
  }
}
function ToolbarComponent_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "select", 14, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("change", function ToolbarComponent_Conditional_9_Conditional_2_Template_select_change_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const style_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](1);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.handleAction(style_r4.value));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](2, ToolbarComponent_Conditional_9_Conditional_2_For_3_Template, 2, 3, "option", 15, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx_r4.blockOptionActions());
  }
}
function ToolbarComponent_Conditional_9_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("mousedown", function ToolbarComponent_Conditional_9_Conditional_3_For_2_Template_button_mousedown_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r7);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.preventDefault());
    })("click", function ToolbarComponent_Conditional_9_Conditional_3_For_2_Template_button_click_0_listener() {
      const command_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r7).$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.format(command_r8[0]));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const command_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("title", command_r8[2]);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-label", command_r8[2]);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](command_r8[1]);
  }
}
function ToolbarComponent_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](1, ToolbarComponent_Conditional_9_Conditional_3_For_2_Template, 3, 3, "button", 16, _forTrack2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx_r4.commands);
  }
}
function ToolbarComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](2, ToolbarComponent_Conditional_9_Conditional_2_Template, 4, 0, "select", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](3, ToolbarComponent_Conditional_9_Conditional_3_Template, 3, 0, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 10)(5, "button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarComponent_Conditional_9_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.move(ctx_r4.Position.UP));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "arrow_upward");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarComponent_Conditional_9_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.move(ctx_r4.Position.DOWN));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "arrow_downward");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarComponent_Conditional_9_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.move(ctx_r4.Position.DELETE));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "delete");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r4.label());
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx_r4.blockOptionActions().length ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx_r4.blockType() === "ParagraphBlockComponent" ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r4.componentContextPositionIndex() <= 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r4.componentContextPositionIndex() >= ctx_r4.count());
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r4.count() <= 1);
  }
}
function ToolbarComponent_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarComponent_Conditional_10_For_2_Template_button_click_0_listener() {
      const option_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.handleAction(option_r10.action));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r10 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-pressed", ctx_r4.selected() === option_r10.action);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r4.describe(option_r10), " ");
  }
}
function ToolbarComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](1, ToolbarComponent_Conditional_10_For_2_Template, 2, 2, "button", 18, _forTrack1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx_r4.blockOptionActions());
  }
}
function ToolbarComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "toolbar-blocks", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("close", function ToolbarComponent_ng_template_11_Template_toolbar_blocks_close_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.close());
    })("addBlock", function ToolbarComponent_ng_template_11_Template_toolbar_blocks_addBlock_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r4.addBlock($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("supportedBlocks", ctx_r4.supportedBlocks());
  }
}
const _c2 = "[_nghost-%COMP%]{display:block;min-width:0;color:var(--ngx-color-text, #152340);font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);--border: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--radius: var(--ngx-radius, 10px);--link: var(--ngx-color-secondary, #2148bd);--surface: var(--ngx-color-surface, #fff)}*[_ngcontent-%COMP%]{box-sizing:border-box}button[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%]{color:inherit;font:inherit;background:none;border:0;min-width:0}button[_ngcontent-%COMP%], select[_ngcontent-%COMP%]{cursor:pointer;border-radius:var(--radius)}button[_ngcontent-%COMP%]{display:inline-flex;justify-content:center;align-items:center;padding:6px;min-height:36px;min-width:36px;gap:8px}mat-icon[_ngcontent-%COMP%]{font-size:20px;width:20px;height:20px;flex:none}button[_ngcontent-%COMP%]:disabled{opacity:.4;cursor:default}button[_ngcontent-%COMP%]:enabled:hover, button[aria-pressed=true][_ngcontent-%COMP%], button[_ngcontent-%COMP%]:focus-visible{background:var(--ngx-color-tint, #e4ebfc);color:var(--ngx-color-text, #152340)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%]   button[_ngcontent-%COMP%]:is(:enabled:hover,[aria-pressed=true],:focus-visible), [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]:is(:enabled:hover,[aria-pressed=true],:focus-visible){color:var(--ngx-color-deep, #201749)}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:1px}.popup[_ngcontent-%COMP%]{background:var(--ngx-color-surface-high, #fff);border:var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);box-shadow:0 4px 12px #15234022;border-radius:var(--radius)}[data-ngx-theme^=\"rewind\"][_nghost-%COMP%]   .popup[_ngcontent-%COMP%], [data-ngx-theme^=\"rewind\"]   [_nghost-%COMP%]   .popup[_ngcontent-%COMP%]{box-shadow:var(--ngx-depth)}";
function HeaderBlockComponent_Case_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0);
  }
}
function HeaderBlockComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, HeaderBlockComponent_Case_1_ng_container_1_Template, 1, 0, "ng-container", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    const sharedHeaderTemplate_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngTemplateOutlet", sharedHeaderTemplate_r1);
  }
}
function HeaderBlockComponent_Case_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0);
  }
}
function HeaderBlockComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, HeaderBlockComponent_Case_2_ng_container_1_Template, 1, 0, "ng-container", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    const sharedHeaderTemplate_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngTemplateOutlet", sharedHeaderTemplate_r1);
  }
}
function HeaderBlockComponent_Case_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0);
  }
}
function HeaderBlockComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, HeaderBlockComponent_Case_3_ng_container_1_Template, 1, 0, "ng-container", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    const sharedHeaderTemplate_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngTemplateOutlet", sharedHeaderTemplate_r1);
  }
}
function HeaderBlockComponent_Case_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0);
  }
}
function HeaderBlockComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, HeaderBlockComponent_Case_4_ng_container_1_Template, 1, 0, "ng-container", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    const sharedHeaderTemplate_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngTemplateOutlet", sharedHeaderTemplate_r1);
  }
}
function HeaderBlockComponent_Case_5_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0);
  }
}
function HeaderBlockComponent_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h5");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, HeaderBlockComponent_Case_5_ng_container_1_Template, 1, 0, "ng-container", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    const sharedHeaderTemplate_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngTemplateOutlet", sharedHeaderTemplate_r1);
  }
}
function HeaderBlockComponent_Case_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0);
  }
}
function HeaderBlockComponent_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h6");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, HeaderBlockComponent_Case_6_ng_container_1_Template, 1, 0, "ng-container", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    const sharedHeaderTemplate_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngTemplateOutlet", sharedHeaderTemplate_r1);
  }
}
function HeaderBlockComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "span", 4);
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("defaultValue", (tmp_2_0 = ctx_r1.formGroup().get(ctx_r1.formControlName())) == null ? null : tmp_2_0.value)("autofocus", ctx_r1.autofocus())("formControlName", ctx_r1.formControlName());
  }
}
const _c3 = ["ngxEditor"];
function ToolbarInlineComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "form", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngSubmit", function ToolbarInlineComponent_Conditional_0_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.applyLink());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "Link URL");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "input", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ToolbarInlineComponent_Conditional_0_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r1.url, $event) || (ctx_r1.url = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Apply");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarInlineComponent_Conditional_0_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.run("unlink"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "Remove");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.url);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", !ctx_r1.validLink());
  }
}
function ToolbarInlineComponent_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarInlineComponent_Conditional_1_For_2_Template_button_click_0_listener() {
      const item_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.run(item_r5[0]));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("title", item_r5[2]);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-label", item_r5[2])("aria-pressed", ctx_r1.active(item_r5[0]));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r5[1]);
  }
}
function ToolbarInlineComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("mousedown", function ToolbarInlineComponent_Conditional_1_Template_div_mousedown_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.preventDefault());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](1, ToolbarInlineComponent_Conditional_1_For_2_Template, 3, 4, "button", 7, _forTrack2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx_r1.options);
  }
}
function HeaderBlockClientComponent_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomElement"](0, "h2", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomProperty"]("innerHTML", ctx_r0.value(), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
function HeaderBlockClientComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomElement"](0, "h3", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomProperty"]("innerHTML", ctx_r0.value(), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
function HeaderBlockClientComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomElement"](0, "h4", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomProperty"]("innerHTML", ctx_r0.value(), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
function HeaderBlockClientComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomElement"](0, "h5", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomProperty"]("innerHTML", ctx_r0.value(), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
function HeaderBlockClientComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomElement"](0, "h6", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomProperty"]("innerHTML", ctx_r0.value(), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
function HeaderBlockClientComponent_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomElement"](0, "h1", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomProperty"]("innerHTML", ctx_r0.value(), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
const _c4 = "[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;color:var(--ngx-color-text, #152340)}:is(h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%], h4[_ngcontent-%COMP%], h5[_ngcontent-%COMP%], h6[_ngcontent-%COMP%]){margin:0;font:400 var(--size) / 1.25 var(--ngx-font-heading, Georgia, serif)}h1[_ngcontent-%COMP%]{--size: 2.75rem}h2[_ngcontent-%COMP%]{--size: 2.5rem}h3[_ngcontent-%COMP%]{--size: 2rem}h4[_ngcontent-%COMP%]{--size: 1.75rem}h5[_ngcontent-%COMP%]{--size: 1.5rem}h6[_ngcontent-%COMP%]{--size: 1.25rem}[contenteditable][_ngcontent-%COMP%]{display:block;min-height:1.28em;font:inherit}[contenteditable][_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--ngx-color-secondary, #2148bd);outline-offset:4px}[data-ngx-theme^=\"rewind\"][_nghost-%COMP%]   h2[_ngcontent-%COMP%], [data-ngx-theme^=\"rewind\"]   [_nghost-%COMP%]   h2[_ngcontent-%COMP%]{--size: 2.125rem;line-height:1.47}";
const _c5 = "[_nghost-%COMP%]{display:flex;flex-direction:column;min-width:0;overflow-wrap:anywhere;color:var(--ngx-color-text, #152340)}p[_ngcontent-%COMP%]{margin:0;min-height:1.55em;font:400 1.125rem/1.55 var(--ngx-font-body, system-ui, sans-serif)}.small[_ngcontent-%COMP%]{font-size:1rem}.large[_ngcontent-%COMP%]{font-size:1.25rem}.title-small[_ngcontent-%COMP%], .title-medium[_ngcontent-%COMP%], .title-large[_ngcontent-%COMP%]{font-weight:600}.title-medium[_ngcontent-%COMP%]{font-size:1.25rem}.title-large[_ngcontent-%COMP%]{font-size:1.5rem}[contenteditable][_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--ngx-color-secondary, #2148bd);outline-offset:4px}";
const _forTrack3 = ($index, $item) => $item.key;
function NgxEditorJs2ViewerComponent_For_1_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0, 1);
  }
  if (rf & 2) {
    const client_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    const block_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngComponentOutlet", client_r1)("ngComponentOutletInputs", block_r2.inputs);
  }
}
function NgxEditorJs2ViewerComponent_For_1_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "Invalid block content");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function NgxEditorJs2ViewerComponent_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](0, NgxEditorJs2ViewerComponent_For_1_Conditional_0_Conditional_0_Template, 1, 2, "ng-container", 1)(1, NgxEditorJs2ViewerComponent_For_1_Conditional_0_Conditional_1_Template, 2, 0, "p", 0);
  }
  if (rf & 2) {
    const block_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](block_r2.inputs ? 0 : 1);
  }
}
function NgxEditorJs2ViewerComponent_For_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "Unsupported block");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function NgxEditorJs2ViewerComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](0, NgxEditorJs2ViewerComponent_For_1_Conditional_0_Template, 2, 1)(1, NgxEditorJs2ViewerComponent_For_1_Conditional_1_Template, 2, 0, "p", 0);
  }
  if (rf & 2) {
    let tmp_10_0;
    const block_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"]((tmp_10_0 = ctx_r2.clients().get(block_r2.componentInstanceName)) ? 0 : 1, tmp_10_0);
  }
}
let ControlAccessorDirective = /*#__PURE__*/(() => {
  class ControlAccessorDirective {
    sanitizer = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__.DomSanitizer);
    elementRef = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef);
    defaultValue = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "defaultValue"
    }] : []));
    onChange = () => {};
    onTouched = () => {};
    writeValue(value) {
      this.elementRef.nativeElement.innerHTML = this.sanitizer.sanitize(_angular_core__WEBPACK_IMPORTED_MODULE_0__.SecurityContext.HTML, value ?? this.defaultValue() ?? '') ?? '';
    }
    registerOnChange(fn) {
      this.onChange = fn;
    }
    registerOnTouched(fn) {
      this.onTouched = fn;
    }
    onBlur() {
      this.onTouched();
    }
    onInput() {
      this.onChange(this.elementRef.nativeElement.innerHTML);
    }
    static ɵfac = function ControlAccessorDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ControlAccessorDirective)();
    };
    static ɵdir = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
      type: ControlAccessorDirective,
      selectors: [["", "controlAccessor", ""]],
      hostBindings: function ControlAccessorDirective_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("blur", function ControlAccessorDirective_blur_HostBindingHandler() {
            return ctx.onBlur();
          })("input", function ControlAccessorDirective_input_HostBindingHandler() {
            return ctx.onInput();
          });
        }
      },
      inputs: {
        defaultValue: [1, "defaultValue"]
      },
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵProvidersFeature"]([{
        provide: _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NG_VALUE_ACCESSOR,
        useExisting: (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(() => ControlAccessorDirective),
        multi: true
      }])]
    });
  }
  return ControlAccessorDirective;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let AutofocusDirective = /*#__PURE__*/(() => {
  class AutofocusDirective {
    elementRef = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef);
    autofocus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(false, ...(ngDevMode ? [{
      debugName: "autofocus"
    }] : []));
    ngAfterContentInit() {
      this.autofocus() && this.elementRef.nativeElement.focus?.();
    }
    static ɵfac = function AutofocusDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AutofocusDirective)();
    };
    static ɵdir = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
      type: AutofocusDirective,
      selectors: [["", "autofocus", ""]],
      inputs: {
        autofocus: [1, "autofocus"]
      }
    });
  }
  return AutofocusDirective;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
var MovePositionActions = /*#__PURE__*/function (MovePositionActions) {
  MovePositionActions["UP"] = "UP";
  MovePositionActions["DOWN"] = "DOWN";
  MovePositionActions["DELETE"] = "DELETE";
  return MovePositionActions;
}(MovePositionActions || {});
let BlockMovementService = /*#__PURE__*/(() => {
  class BlockMovementService {
    componentRefMap = new Map();
    count = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(0, ...(ngDevMode ? [{
      debugName: "count"
    }] : []));
    clearComponentRefs() {
      this.count.set(0);
      this.componentRefMap.clear();
    }
    getNgxEditorJsBlocks() {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(Array.from(this.componentRefMap.values()));
    }
    newComponentAttached(componentRef) {
      this.componentRefMap.set(componentRef.instance.formControlName(), componentRef);
      this.count.set(this.componentRefMap.size);
    }
    updateComponentIndices(ngxEditor) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.from)(this.componentRefMap.values()).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(componentRef => componentRef.setInput('sortIndex', ngxEditor.indexOf(componentRef.hostView))));
    }
    moveBlockComponentPosition(ngxEditor, action, index) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(Array.from(this.componentRefMap.values())).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(componentRefs => componentRefs.find(componentRef => ngxEditor.indexOf(componentRef.hostView) === index - 1)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.filter)(componentRef => !!componentRef), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(componentRef => ({
        componentRef,
        totalComponents: ngxEditor.length - 1,
        currentIndex: ngxEditor.indexOf(componentRef.hostView),
        newIndex: index => action === MovePositionActions.UP ? index - 1 : index + 1
      })), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(({
        componentRef,
        totalComponents,
        currentIndex,
        newIndex
      }) => ({
        componentRef,
        currentIndex,
        newIndex: Math.max(0, Math.min(newIndex(currentIndex), totalComponents))
      })), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.filter)(({
        currentIndex,
        newIndex
      }) => currentIndex !== newIndex), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(({
        componentRef,
        newIndex
      }) => {
        ngxEditor.move(componentRef.hostView, newIndex);
        componentRef.setInput('sortIndex', newIndex);
        componentRef.setInput('autofocus', true);
      }), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.defaultIfEmpty)(false));
    }
    removeBlockComponent(ngxEditor, index, clear = false) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(Array.from(this.componentRefMap.values())).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.filter)(componentRefs => clear || componentRefs.length !== 1), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(componentRefs => componentRefs.find(componentRef => ngxEditor.indexOf(componentRef.hostView) === index - 1)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(componentRef => {
        if (!componentRef || !this.componentRefMap.delete(componentRef.instance.formControlName())) return false;
        this.count.set(this.componentRefMap.size);
        return true;
      }), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(successful => successful && ngxEditor.remove(index - 1)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.defaultIfEmpty)(false));
    }
    static ɵfac = function BlockMovementService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BlockMovementService)();
    };
    static ɵprov = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: BlockMovementService,
      factory: BlockMovementService.ɵfac,
      providedIn: 'root'
    });
  }
  return BlockMovementService;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
const createUID = () => Math.random().toString(36).substring(7);
let EditorJsService = /*#__PURE__*/(() => {
  class EditorJsService {
    formBuilder = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormBuilder);
    blockMovementService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(BlockMovementService);
    ngxEditor;
    formGroup = this.formBuilder.group({});
    // TODO - Handle this idiomatically
    setNgxEditor(ngxEditor) {
      this.ngxEditor = ngxEditor;
    }
    getBlocks$() {
      return this.blockMovementService.getNgxEditorJsBlocks().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(refs => refs.map(({
        instance
      }) => ({
        blockId: instance.formControlName(),
        sortIndex: instance.sortIndex(),
        componentInstanceName: instance.componentInstanceName,
        savedAction: instance.savedAction(),
        dataClean: instance.formGroup().get(instance.formControlName())?.value
      })).sort((a, b) => a.sortIndex - b.sortIndex)));
    }
    createNgxEditorJsBlockWithComponent(blockComponent, componentContextPositionIndex) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)({
        blockId: createUID(),
        sortIndex: componentContextPositionIndex,
        componentInstanceName: blockComponent.name,
        component: blockComponent,
        // TODO - Force content-type for dataClean? JSON, HTML, etc.
        // TODO - And maybe rename dataClean to just data?
        dataClean: '',
        autofocus: true
      });
    }
    addBlockComponent(ngxEditorJsBlock, emitEvent = true) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.forkJoin)([this.createFormGroupControl(ngxEditorJsBlock, emitEvent), this.attachComponent(ngxEditorJsBlock), this.blockMovementService.updateComponentIndices(this.ngxEditor)]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(() => void 0));
    }
    createFormGroupControl({
      blockId,
      dataClean
    }, emitEvent = true) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(this.formBuilder.control(dataClean, [])).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(formControl => this.formGroup.addControl(blockId, formControl, {
        emitEvent
      })));
    }
    attachComponent({
      component,
      blockId,
      autofocus,
      savedAction,
      sortIndex: index
    }) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(blockId).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(controlName => {
        const componentRef = this.ngxEditor.createComponent(component, {
          index
        });
        componentRef.location.nativeElement.classList.add('ngx-editor-js2-block');
        componentRef.setInput('sortIndex', index);
        componentRef.setInput('formGroup', this.formGroup);
        componentRef.setInput('formControlName', controlName);
        componentRef.setInput('autofocus', autofocus);
        savedAction && componentRef.instance.actionCallback?.(savedAction, false);
        this.blockMovementService.newComponentAttached(componentRef);
        return componentRef;
      }));
    }
    determineMovePositionAction(action, index, formControlName) {
      const deleting = action === MovePositionActions.DELETE;
      const change = deleting ? this.removeBlockComponent(index, formControlName) : this.blockMovementService.moveBlockComponentPosition(this.ngxEditor, action, index);
      return change.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(changed => {
        if (changed && !deleting) this.formGroup.updateValueAndValidity();
      }), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.switchMap)(() => this.blockMovementService.updateComponentIndices(this.ngxEditor)));
    }
    moveBlockComponentPosition(previousIndex, currentIndex) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(this.ngxEditor.get(previousIndex)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.filter)(viewRef => !!viewRef), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(viewRef => {
        this.ngxEditor.move(viewRef, currentIndex);
      }), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.switchMap)(() => this.blockMovementService.updateComponentIndices(this.ngxEditor)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.defaultIfEmpty)(false));
    }
    removeBlockComponent(index, formControlName, clear = false) {
      return this.blockMovementService.removeBlockComponent(this.ngxEditor, index, clear).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(removed => {
        if (removed) this.formGroup.removeControl(formControlName, {
          emitEvent: !clear
        });
      }));
    }
    clearBlocks() {
      return this.blockMovementService.getNgxEditorJsBlocks().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.filter)(componentRefs => componentRefs.length > 0), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(componentRefs => componentRefs.sort((a, b) => b.instance.sortIndex() - a.instance.sortIndex())), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.mergeMap)(componentRefs => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.forkJoin)(Array.from(componentRefs.values()).map(componentRef => this.removeBlockComponent(componentRef.instance.sortIndex() + 1, componentRef.instance.formControlName(), true)))), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.switchMap)(() => this.blockMovementService.updateComponentIndices(this.ngxEditor)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(() => {
        this.blockMovementService.clearComponentRefs();
        this.ngxEditor.clear();
      }), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.defaultIfEmpty)(false));
    }
    static ɵfac = function EditorJsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || EditorJsService)();
    };
    static ɵprov = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: EditorJsService,
      factory: EditorJsService.ɵfac,
      providedIn: 'root'
    });
  }
  return EditorJsService;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let ToolFabService = /*#__PURE__*/(() => {
  class ToolFabService {
    editor = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(EditorJsService);
    blocks = (0,_angular_core_rxjs_interop__WEBPACK_IMPORTED_MODULE_3__.toSignal)((0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(NgxEditorJs2Service).supportedBlocks$, {
      requireSync: true
    });
    addBlock = (block, index) => this.editor.createNgxEditorJsBlockWithComponent(block, index).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.switchMap)(value => this.editor.addBlockComponent(value)));
    move(action, index, id) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.lastValueFrom)(this.editor.determineMovePositionAction(action, index, id));
    }
    static ɵfac = function ToolFabService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ToolFabService)();
    };
    static ɵprov = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: ToolFabService,
      factory: ToolFabService.ɵfac,
      providedIn: 'root'
    });
  }
  return ToolFabService;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
const catalog = {
  HeaderBlockComponent: ['Header', 'title'],
  ParagraphBlockComponent: ['Paragraph', 'text_fields'],
  NgxEditorJs2BlockquotesComponent: ['Blockquotes', 'format_quote'],
  NgxEditorJs2PanelComponent: ['Panel', 'info'],
  NgxEditorJs2CodemirrorComponent: ['CodeMirror', 'code'],
  NgxEditorJs2ImageComponent: ['Image', 'image'],
  NgxEditorJs2MermaidjsComponent: ['MermaidJS', 'device_hub'],
  NgxEditorJs2MfeLoaderComponent: ['MFE Loader', 'apps'],
  NgxEditorJs2PopQuizComponent: ['Pop Quiz', 'help']
};
function describeBlock(block) {
  const [label, icon] = catalog[block.componentInstanceName] ?? [block.name, 'widgets'];
  const rank = Object.keys(catalog).indexOf(block.componentInstanceName);
  return {
    ...block,
    label,
    icon,
    rank: rank < 0 ? Infinity : rank
  };
}
const labels = {
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  json: 'JSON',
  css: 'CSS',
  html: 'HTML',
  'flex-start': 'Left',
  'flex-end': 'Right',
  'title-small': 'Title small',
  'title-medium': 'Title medium',
  'title-large': 'Title large'
};
function actionLabel({
  action,
  text
}) {
  return labels[action] ?? text ?? action.charAt(0).toUpperCase() + action.slice(1).replaceAll('-', ' ');
}
let ToolbarBlocksComponent = /*#__PURE__*/(() => {
  class ToolbarBlocksComponent {
    addBlockEmitter = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)({
      alias: 'addBlock'
    });
    close = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)();
    supportedBlocks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)([], ...(ngDevMode ? [{
      debugName: "supportedBlocks"
    }] : []));
    query = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)('', ...(ngDevMode ? [{
      debugName: "query"
    }] : []));
    search = _angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild.required('search');
    matches = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => {
      const term = this.query().trim().toLowerCase();
      return this.supportedBlocks().map(describeBlock).filter(block => [block.name, block.label].some(name => name.toLowerCase().includes(term))).sort((a, b) => a.rank - b.rank);
    }, ...(ngDevMode ? [{
      debugName: "matches"
    }] : []));
    constructor() {
      (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.afterNextRender)(() => this.search().nativeElement.focus());
    }
    chooseFirst(event) {
      event.preventDefault();
      const first = this.matches()[0];
      if (first) this.addBlockEmitter.emit(first.component);
    }
    static ɵfac = function ToolbarBlocksComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ToolbarBlocksComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ToolbarBlocksComponent,
      selectors: [["toolbar-blocks"]],
      viewQuery: function ToolbarBlocksComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuerySignal"](ctx.search, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        supportedBlocks: [1, "supportedBlocks"]
      },
      outputs: {
        addBlockEmitter: "addBlock",
        close: "close"
      },
      decls: 13,
      vars: 1,
      consts: [["search", ""], ["role", "dialog", "aria-label", "Insert block", "cdkTrapFocus", "", 1, "popup"], ["placeholder", "Filter blocks", "aria-label", "Filter blocks", 3, "input", "keydown.enter"], ["type", "button", "aria-label", "Close block picker", 3, "click"], [1, "grid"], ["type", "button"], ["role", "status"], ["type", "button", 3, "click"]],
      template: function ToolbarBlocksComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "section", 1)(1, "header")(2, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "search");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "input", 2, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("input", function ToolbarBlocksComponent_Template_input_input_4_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            const search_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](5);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.query.set(search_r2.value));
          })("keydown.enter", function ToolbarBlocksComponent_Template_input_keydown_enter_4_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.chooseFirst($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarBlocksComponent_Template_button_click_6_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.close.emit());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "close");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](10, ToolbarBlocksComponent_For_11_Template, 4, 2, "button", 5, _forTrack0, false, ToolbarBlocksComponent_ForEmpty_12_Template, 2, 0, "p", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx.matches());
        }
      },
      dependencies: [_angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIcon, _angular_cdk_a11y__WEBPACK_IMPORTED_MODULE_8__.A11yModule, _angular_cdk_a11y__WEBPACK_IMPORTED_MODULE_8__.CdkTrapFocus],
      styles: ["[_nghost-%COMP%]{display:block;min-width:0;color:var(--ngx-color-text, #152340);font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);--border: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--radius: var(--ngx-radius, 10px);--link: var(--ngx-color-secondary, #2148bd);--surface: var(--ngx-color-surface, #fff)}*[_ngcontent-%COMP%]{box-sizing:border-box}button[_ngcontent-%COMP%], select[_ngcontent-%COMP%], input[_ngcontent-%COMP%]{color:inherit;font:inherit;background:none;border:0;min-width:0}button[_ngcontent-%COMP%], select[_ngcontent-%COMP%]{cursor:pointer;border-radius:var(--radius)}button[_ngcontent-%COMP%]{display:inline-flex;justify-content:center;align-items:center;padding:6px;min-height:36px;min-width:36px;gap:8px}mat-icon[_ngcontent-%COMP%]{font-size:20px;width:20px;height:20px;flex:none}button[_ngcontent-%COMP%]:disabled{opacity:.4;cursor:default}button[_ngcontent-%COMP%]:enabled:hover, button[aria-pressed=true][_ngcontent-%COMP%], button[_ngcontent-%COMP%]:focus-visible{background:var(--ngx-color-tint, #e4ebfc);color:var(--ngx-color-text, #152340)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%]   button[_ngcontent-%COMP%]:is(:enabled:hover,[aria-pressed=true],:focus-visible), [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]:is(:enabled:hover,[aria-pressed=true],:focus-visible){color:var(--ngx-color-deep, #201749)}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:1px}.popup[_ngcontent-%COMP%]{background:var(--ngx-color-surface-high, #fff);border:var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);box-shadow:0 4px 12px #15234022;border-radius:var(--radius)}[data-ngx-theme^=\"rewind\"][_nghost-%COMP%]   .popup[_ngcontent-%COMP%], [data-ngx-theme^=\"rewind\"]   [_nghost-%COMP%]   .popup[_ngcontent-%COMP%]{box-shadow:var(--ngx-depth)}", "section[_ngcontent-%COMP%]{width:min(844px,calc(100vw - 32px));max-height:min(480px,75dvh);overflow:auto}header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:var(--border)}input[_ngcontent-%COMP%]{flex:1;font-weight:400;font-size:16px}input[_ngcontent-%COMP%]::placeholder{color:var(--ngx-color-muted, #45546b)}.grid[_ngcontent-%COMP%]{padding:16px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;min-height:244px;align-content:start}@media(max-width:640px){.grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:430px){.grid[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}}.grid[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{grid-column:1 / -1}section[_ngcontent-%COMP%]:has(input:focus)   .grid[_ngcontent-%COMP%]:not(:hover)   button[_ngcontent-%COMP%]:first-child{background:var(--ngx-color-tint, #e4ebfc);color:var(--ngx-color-text, #152340)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%]   section[_ngcontent-%COMP%]:has(input:focus)   .grid[_ngcontent-%COMP%]:not(:hover)   button[_ngcontent-%COMP%]:first-child, [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]   section[_ngcontent-%COMP%]:has(input:focus)   .grid[_ngcontent-%COMP%]:not(:hover)   button[_ngcontent-%COMP%]:first-child{color:var(--ngx-color-deep, #201749)}section[_ngcontent-%COMP%]:has(input:focus)   .grid[_ngcontent-%COMP%]:not(:hover)   button[_ngcontent-%COMP%]:first-child   mat-icon[_ngcontent-%COMP%]{color:inherit}.grid[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{justify-content:flex-start;padding:12px 16px;gap:16px;min-height:64px;overflow-wrap:anywhere}.grid[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--link);font-size:24px;width:24px;height:24px}.grid[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:is(:hover,:focus-visible)   mat-icon[_ngcontent-%COMP%]{color:inherit}"]
    });
  }
  return ToolbarBlocksComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let ToolbarComponent = /*#__PURE__*/(() => {
  class ToolbarComponent {
    host = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef);
    trigger = _angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild.required('add');
    Position = MovePositionActions;
    componentContextPositionIndex = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "componentContextPositionIndex"
    }] : []));
    supportedBlocks = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "supportedBlocks"
    }] : []));
    blockOptionActions = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)([], ...(ngDevMode ? [{
      debugName: "blockOptionActions"
    }] : []));
    actionCallback = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(() => () => {}, ...(ngDevMode ? [{
      debugName: "actionCallback"
    }] : []));
    addBlockCallback = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "addBlockCallback"
    }] : []));
    moveBlockPositionCallback = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "moveBlockPositionCallback"
    }] : []));
    blockType = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "blockType"
    }] : []));
    selected = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "selected"
    }] : []));
    count = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(0, ...(ngDevMode ? [{
      debugName: "count"
    }] : []));
    openBlocks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(false, ...(ngDevMode ? [{
      debugName: "openBlocks"
    }] : []));
    describe = actionLabel;
    label = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => {
      const block = this.supportedBlocks().find(item => item.componentInstanceName === this.blockType());
      return block ? describeBlock(block).label : 'Block';
    }, ...(ngDevMode ? [{
      debugName: "label"
    }] : []));
    showPresets = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => ['HeaderBlockComponent', 'NgxEditorJs2PanelComponent', 'NgxEditorJs2CodemirrorComponent'].includes(this.blockType() ?? ''), ...(ngDevMode ? [{
      debugName: "showPresets"
    }] : []));
    commands = [['justifyLeft', 'format_align_left', 'Align left'], ['justifyCenter', 'format_align_center', 'Center'], ['justifyRight', 'format_align_right', 'Align right'], ['justifyFull', 'format_align_justify', 'Justify'], ['insertUnorderedList', 'format_list_bulleted', 'Bulleted list'], ['insertOrderedList', 'format_list_numbered', 'Numbered list']];
    format(command) {
      const editor = this.host.nativeElement.closest('.ngx-editor-js2-block')?.querySelector('[contenteditable]');
      if (!editor) return;
      editor.focus();
      document.execCommand(command);
      // Angular strips inline style attributes when rendering saved rich text.
      for (const element of [editor, ...editor.querySelectorAll('[style]')]) {
        if (!element.style.textAlign) continue;
        const alignment = element.style.textAlign;
        element.style.removeProperty('text-align');
        if (element === editor) {
          const wrapper = document.createElement('div');
          wrapper.setAttribute('align', alignment);
          wrapper.append(...editor.childNodes);
          editor.append(wrapper);
        } else element.setAttribute('align', alignment);
      }
      editor.dispatchEvent(new Event('input', {
        bubbles: true
      }));
    }
    move(action) {
      void this.moveBlockPositionCallback()(action, this.componentContextPositionIndex());
    }
    handleAction(action) {
      this.actionCallback()(action);
    }
    addBlock(block) {
      this.openBlocks.set(false);
      void (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.firstValueFrom)(this.addBlockCallback()(block, this.componentContextPositionIndex()));
    }
    close() {
      this.openBlocks.set(false);
      this.trigger().nativeElement.focus();
    }
    static ɵfac = function ToolbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ToolbarComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ToolbarComponent,
      selectors: [["toolbar"]],
      viewQuery: function ToolbarComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuerySignal"](ctx.trigger, _c1, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        componentContextPositionIndex: [1, "componentContextPositionIndex"],
        supportedBlocks: [1, "supportedBlocks"],
        blockOptionActions: [1, "blockOptionActions"],
        actionCallback: [1, "actionCallback"],
        addBlockCallback: [1, "addBlockCallback"],
        moveBlockPositionCallback: [1, "moveBlockPositionCallback"],
        blockType: [1, "blockType"],
        selected: [1, "selected"],
        count: [1, "count"]
      },
      decls: 12,
      vars: 10,
      consts: [["add", "", "origin", "cdkOverlayOrigin"], ["style", ""], ["role", "group", 1, "bar"], ["type", "button", "cdkOverlayOrigin", "", "aria-label", "Add block below", "title", "Add block below", "aria-haspopup", "dialog", 3, "click"], ["cdkDragHandle", "", "title", "Drag to reorder", 1, "grip"], [1, "presets"], ["cdkConnectedOverlay", "", "cdkConnectedOverlayBackdropClass", "cdk-overlay-transparent-backdrop", 3, "backdropClick", "overlayKeydown", "detach", "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayHasBackdrop", "cdkConnectedOverlayPush", "cdkConnectedOverlayViewportMargin", "cdkConnectedOverlayOffsetY"], [1, "name"], ["aria-label", "Block style"], [1, "formats"], [1, "moves"], ["type", "button", "aria-label", "Move up", "title", "Move up", 3, "click", "disabled"], ["type", "button", "aria-label", "Move down", "title", "Move down", 3, "click", "disabled"], ["type", "button", "aria-label", "Delete block", "title", "Delete block", 1, "delete", 3, "click", "disabled"], ["aria-label", "Block style", 3, "change"], [3, "value", "selected"], ["type", "button", 3, "title"], ["type", "button", 3, "mousedown", "click", "title"], ["type", "button"], ["type", "button", 3, "click"], [3, "close", "addBlock", "supportedBlocks"]],
      template: function ToolbarComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 2)(1, "button", 3, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ToolbarComponent_Template_button_click_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.openBlocks.set(true));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "add");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "span", 4)(7, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "drag_indicator");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](9, ToolbarComponent_Conditional_9_Template, 14, 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](10, ToolbarComponent_Conditional_10_Template, 3, 0, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](11, ToolbarComponent_ng_template_11_Template, 1, 1, "ng-template", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("backdropClick", function ToolbarComponent_Template_ng_template_backdropClick_11_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.close());
          })("overlayKeydown", function ToolbarComponent_Template_ng_template_overlayKeydown_11_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.key === "Escape" && ctx.close());
          })("detach", function ToolbarComponent_Template_ng_template_detach_11_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.openBlocks.set(false));
          });
        }
        if (rf & 2) {
          const origin_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-label", ctx.label() + " tools");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-expanded", ctx.openBlocks());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx.blockType() ? 9 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx.showPresets() ? 10 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("cdkConnectedOverlayOrigin", origin_r12)("cdkConnectedOverlayOpen", ctx.openBlocks())("cdkConnectedOverlayHasBackdrop", true)("cdkConnectedOverlayPush", true)("cdkConnectedOverlayViewportMargin", 12)("cdkConnectedOverlayOffsetY", 8);
        }
      },
      dependencies: [_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.CdkDragHandle, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIcon, _angular_cdk_overlay__WEBPACK_IMPORTED_MODULE_7__.OverlayModule, _angular_cdk_overlay__WEBPACK_IMPORTED_MODULE_7__.CdkConnectedOverlay, _angular_cdk_overlay__WEBPACK_IMPORTED_MODULE_7__.CdkOverlayOrigin, ToolbarBlocksComponent],
      styles: [_c2, "[_nghost-%COMP%]{order:-1;margin-bottom:18px;container-type:inline-size}.bar[_ngcontent-%COMP%], .presets[_ngcontent-%COMP%], .moves[_ngcontent-%COMP%], .formats[_ngcontent-%COMP%], .grip[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap}.bar[_ngcontent-%COMP%]{background:var(--ngx-color-surface-low, #eef1f8);min-height:54px;padding:6px 8px;gap:4px;border:var(--border);border-radius:var(--radius);color:var(--ngx-color-muted, #45546b)}.bar[_ngcontent-%COMP%] > button[_ngcontent-%COMP%]{color:var(--link)}.grip[_ngcontent-%COMP%]{cursor:grab;touch-action:none;padding:6px 10px 6px 4px;border-right:var(--border)}.name[_ngcontent-%COMP%]{color:var(--ngx-color-text, #152340);padding-inline:12px;min-width:20%}select[_ngcontent-%COMP%], .presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{background:var(--surface);border:var(--border);color:var(--ngx-color-text, #152340);padding:6px 12px}select[_ngcontent-%COMP%]{min-height:38px;width:min(186px,26%)}.moves[_ngcontent-%COMP%]{margin-left:auto;gap:6px}.delete[_ngcontent-%COMP%]{color:var(--ngx-color-error, #ad2539)}.presets[_ngcontent-%COMP%]{gap:8px;margin-top:12px}.presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 1 126px}.presets[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%]{background:var(--ngx-color-tint, #e4ebfc)}.presets[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%]{border-color:var(--link)}@container (max-width:795px){.formats[_ngcontent-%COMP%]{order:1;flex-basis:100%}}@container (max-width:560px){.name[_ngcontent-%COMP%]{min-width:0;padding-inline:4px}select[_ngcontent-%COMP%]{order:1;flex:1 0 100%}.presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 0 28%}.moves[_ngcontent-%COMP%]{gap:0}}"]
    });
  }
  return ToolbarComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let ToolbarFabDirective = /*#__PURE__*/(() => {
  class ToolbarFabDirective {
    tools = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(ToolFabService);
    container = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_0__.ViewContainerRef);
    autofocus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "autofocus"
    }] : []));
    blockOptionActions = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "blockOptionActions"
    }] : []));
    actionCallback = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "actionCallback"
    }] : []));
    componentContextPositionIndex = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "componentContextPositionIndex"
    }] : []));
    formControlName = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "formControlName"
    }] : []));
    blockId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "blockId"
    }] : []));
    constructor() {
      // Keep the same view and focus when a block moves or its style changes.
      const toolbar = this.container.createComponent(ToolbarComponent);
      toolbar.setInput('addBlockCallback', this.tools.addBlock);
      toolbar.setInput('moveBlockPositionCallback', (action, index) => this.tools.move(action, index, this.blockId() ?? this.formControlName()));
      (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.effect)(() => {
        const id = this.blockId() ?? this.formControlName();
        const instance = this.tools.editor.blockMovementService.componentRefMap.get(id ?? '')?.instance;
        toolbar.setInput('componentContextPositionIndex', this.componentContextPositionIndex() + 1);
        toolbar.setInput('supportedBlocks', this.tools.blocks());
        toolbar.setInput('blockOptionActions', this.blockOptionActions() ?? []);
        toolbar.setInput('actionCallback', this.actionCallback());
        toolbar.setInput('blockType', instance?.componentInstanceName);
        toolbar.setInput('selected', instance?.savedAction());
        toolbar.setInput('count', this.tools.editor.blockMovementService.count());
      });
    }
    static ɵfac = function ToolbarFabDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ToolbarFabDirective)();
    };
    static ɵdir = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
      type: ToolbarFabDirective,
      selectors: [["", "toolbarFab", ""]],
      inputs: {
        autofocus: [1, "autofocus"],
        blockOptionActions: [1, "blockOptionActions"],
        actionCallback: [1, "actionCallback"],
        componentContextPositionIndex: [1, "componentContextPositionIndex"],
        formControlName: [1, "formControlName"],
        blockId: [1, "blockId"]
      }
    });
  }
  return ToolbarFabDirective;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let CleanPasteDataDirective = /*#__PURE__*/(() => {
  class CleanPasteDataDirective {
    onPaste(event) {
      event.preventDefault();
      const text = event.clipboardData?.getData('text/plain');
      document.execCommand('insertText', false, text);
    }
    static ɵfac = function CleanPasteDataDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || CleanPasteDataDirective)();
    };
    static ɵdir = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
      type: CleanPasteDataDirective,
      selectors: [["", "cleanPasteData", ""]],
      hostBindings: function CleanPasteDataDirective_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("paste", function CleanPasteDataDirective_paste_HostBindingHandler($event) {
            return ctx.onPaste($event);
          });
        }
      }
    });
  }
  return CleanPasteDataDirective;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let HeaderBlockComponent = /*#__PURE__*/(() => {
  class HeaderBlockComponent {
    sortIndex = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(0, ...(ngDevMode ? [{
      debugName: "sortIndex"
    }] : []));
    componentInstanceName = 'HeaderBlockComponent';
    autofocus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(true, ...(ngDevMode ? [{
      debugName: "autofocus"
    }] : []));
    formGroup = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "formGroup"
    }] : []));
    formControlName = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "formControlName"
    }] : []));
    blockOptionActions = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)([{
      action: 'h1',
      text: 'H1'
    }, {
      action: 'h2',
      text: 'H2'
    }, {
      action: 'h3',
      text: 'H3'
    }, {
      action: 'h4',
      text: 'H4'
    }, {
      action: 'h5',
      text: 'H5'
    }, {
      action: 'h6',
      text: 'H6'
    }], ...(ngDevMode ? [{
      debugName: "blockOptionActions"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)('h1', ...(ngDevMode ? [{
      debugName: "savedAction"
    }] : []));
    actionCallbackBind = this.actionCallback.bind(this);
    actionCallback(selectedAction, updateFormValue = true) {
      this.savedAction.set(selectedAction);
      updateFormValue && this.formGroup().updateValueAndValidity();
    }
    static ɵfac = function HeaderBlockComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || HeaderBlockComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: HeaderBlockComponent,
      selectors: [["header-block"]],
      hostAttrs: [1, "cdk-drag-animating"],
      inputs: {
        sortIndex: [1, "sortIndex"],
        autofocus: [1, "autofocus"],
        formGroup: [1, "formGroup"],
        formControlName: [1, "formControlName"],
        blockOptionActions: [1, "blockOptionActions"]
      },
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵHostDirectivesFeature"]([_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.CdkDrag])],
      decls: 9,
      vars: 6,
      consts: [["sharedHeaderTemplate", ""], ["toolbarFab", "", 3, "blockId", "actionCallback", "blockOptionActions", "componentContextPositionIndex"], [3, "formGroup"], [4, "ngTemplateOutlet"], ["controlAccessor", "", "cleanPasteData", "", "contentEditable", "", 3, "defaultValue", "autofocus", "formControlName"]],
      template: function HeaderBlockComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](0, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](1, HeaderBlockComponent_Case_1_Template, 2, 1, "h1")(2, HeaderBlockComponent_Case_2_Template, 2, 1, "h2")(3, HeaderBlockComponent_Case_3_Template, 2, 1, "h3")(4, HeaderBlockComponent_Case_4_Template, 2, 1, "h4")(5, HeaderBlockComponent_Case_5_Template, 2, 1, "h5")(6, HeaderBlockComponent_Case_6_Template, 2, 1, "h6");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](7, HeaderBlockComponent_ng_template_7_Template, 1, 3, "ng-template", 2, 0, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplateRefExtractor"]);
        }
        if (rf & 2) {
          let tmp_5_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("blockId", ctx.formControlName())("actionCallback", ctx.actionCallbackBind)("blockOptionActions", ctx.blockOptionActions())("componentContextPositionIndex", ctx.sortIndex());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"]((tmp_5_0 = ctx.savedAction()) === "h1" ? 1 : tmp_5_0 === "h2" ? 2 : tmp_5_0 === "h3" ? 3 : tmp_5_0 === "h4" ? 4 : tmp_5_0 === "h5" ? 5 : tmp_5_0 === "h6" ? 6 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formGroup", ctx.formGroup());
        }
      },
      dependencies: [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControlName, ControlAccessorDirective, AutofocusDirective, ToolbarFabDirective, CleanPasteDataDirective, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgTemplateOutlet],
      styles: ["[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;color:var(--ngx-color-text, #152340)}:is(h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%], h4[_ngcontent-%COMP%], h5[_ngcontent-%COMP%], h6[_ngcontent-%COMP%]){margin:0;font:400 var(--size) / 1.25 var(--ngx-font-heading, Georgia, serif)}h1[_ngcontent-%COMP%]{--size: 2.75rem}h2[_ngcontent-%COMP%]{--size: 2.5rem}h3[_ngcontent-%COMP%]{--size: 2rem}h4[_ngcontent-%COMP%]{--size: 1.75rem}h5[_ngcontent-%COMP%]{--size: 1.5rem}h6[_ngcontent-%COMP%]{--size: 1.25rem}[contenteditable][_ngcontent-%COMP%]{display:block;min-height:1.28em;font:inherit}[contenteditable][_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--ngx-color-secondary, #2148bd);outline-offset:4px}[data-ngx-theme^=\"rewind\"][_nghost-%COMP%]   h2[_ngcontent-%COMP%], [data-ngx-theme^=\"rewind\"]   [_nghost-%COMP%]   h2[_ngcontent-%COMP%]{--size: 2.125rem;line-height:1.47}"]
    });
  }
  return HeaderBlockComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let ParagraphBlockComponent = /*#__PURE__*/(() => {
  class ParagraphBlockComponent {
    sortIndex = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(0, ...(ngDevMode ? [{
      debugName: "sortIndex"
    }] : []));
    componentInstanceName = 'ParagraphBlockComponent';
    autofocus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(true, ...(ngDevMode ? [{
      debugName: "autofocus"
    }] : []));
    formGroup = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "formGroup"
    }] : []));
    formControlName = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "formControlName"
    }] : []));
    blockOptionActions = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)([{
      action: 'small',
      icon: 'density_small'
    }, {
      action: 'medium',
      icon: 'density_medium'
    }, {
      action: 'large',
      icon: 'density_large'
    }, {
      action: 'title-small',
      text: 'TS'
    }, {
      action: 'title-medium',
      text: 'TM'
    }, {
      action: 'title-large',
      text: 'TL'
    }], ...(ngDevMode ? [{
      debugName: "blockOptionActions"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)('medium', ...(ngDevMode ? [{
      debugName: "savedAction"
    }] : []));
    actionCallbackBind = this.actionCallback.bind(this);
    actionCallback(action, updateFormValue = true) {
      this.savedAction.update(() => action);
      updateFormValue && this.formGroup().updateValueAndValidity();
    }
    static ɵfac = function ParagraphBlockComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ParagraphBlockComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ParagraphBlockComponent,
      selectors: [["paragraph-block"]],
      hostAttrs: [1, "cdk-drag-animating"],
      inputs: {
        sortIndex: [1, "sortIndex"],
        autofocus: [1, "autofocus"],
        formGroup: [1, "formGroup"],
        formControlName: [1, "formControlName"],
        blockOptionActions: [1, "blockOptionActions"]
      },
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵHostDirectivesFeature"]([_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.CdkDrag])],
      decls: 2,
      vars: 8,
      consts: [[3, "formGroup"], ["controlAccessor", "", "contentEditable", "", "toolbarFab", "", "cleanPasteData", "", 3, "ngClass", "defaultValue", "actionCallback", "autofocus", "blockOptionActions", "formControlName", "componentContextPositionIndex"]],
      template: function ParagraphBlockComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "p", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
        }
        if (rf & 2) {
          let tmp_2_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formGroup", ctx.formGroup());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx.savedAction())("defaultValue", (tmp_2_0 = ctx.formGroup().get(ctx.formControlName())) == null ? null : tmp_2_0.value)("actionCallback", ctx.actionCallbackBind)("autofocus", ctx.autofocus())("blockOptionActions", ctx.blockOptionActions())("formControlName", ctx.formControlName())("componentContextPositionIndex", ctx.sortIndex());
        }
      },
      dependencies: [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControlName, ControlAccessorDirective, AutofocusDirective, ToolbarFabDirective, CleanPasteDataDirective, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgClass],
      styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column;min-width:0;overflow-wrap:anywhere;color:var(--ngx-color-text, #152340)}p[_ngcontent-%COMP%]{margin:0;min-height:1.55em;font:400 1.125rem/1.55 var(--ngx-font-body, system-ui, sans-serif)}.small[_ngcontent-%COMP%]{font-size:1rem}.large[_ngcontent-%COMP%]{font-size:1.25rem}.title-small[_ngcontent-%COMP%], .title-medium[_ngcontent-%COMP%], .title-large[_ngcontent-%COMP%]{font-weight:600}.title-medium[_ngcontent-%COMP%]{font-size:1.25rem}.title-large[_ngcontent-%COMP%]{font-size:1.5rem}[contenteditable][_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--ngx-color-secondary, #2148bd);outline-offset:4px}"]
    });
  }
  return ParagraphBlockComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
const NGX_EDITORJS_OPTIONS = /*#__PURE__*/new _angular_core__WEBPACK_IMPORTED_MODULE_0__.InjectionToken('NGX_EDITORJS_OPTIONS');
let NgxEditorJs2Service = /*#__PURE__*/(() => {
  class NgxEditorJs2Service {
    editorJsService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(EditorJsService);
    consumerSupportedBlocks = new rxjs__WEBPACK_IMPORTED_MODULE_4__.BehaviorSubject((0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(NGX_EDITORJS_OPTIONS, {
      optional: true
    })?.consumerSupportedBlocks ?? []);
    internalSupportedBlocks = new rxjs__WEBPACK_IMPORTED_MODULE_4__.BehaviorSubject([{
      name: 'Paragraph',
      component: ParagraphBlockComponent,
      componentInstanceName: 'ParagraphBlockComponent'
    }, {
      name: 'Header',
      component: HeaderBlockComponent,
      componentInstanceName: 'HeaderBlockComponent'
    }]);
    supportedBlocks$ = (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.combineLatest)([this.internalSupportedBlocks.asObservable(), this.consumerSupportedBlocks.asObservable()]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(([internal, consumer]) => [...internal, ...consumer]));
    blocksToLoad = new rxjs__WEBPACK_IMPORTED_MODULE_4__.BehaviorSubject([]);
    loadBlocks$ = this.blocksToLoad.asObservable().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.delay)(0), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.exhaustMap)(blocks => this.clearBlocksFromEditorJs(blocks)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(([blocks]) => this.determineToloadDefaultBlocks(blocks)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(blocks => this.removeDuplicateBlocksWithSameIds(blocks)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(blocks => this.sortBlocks(blocks)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.switchMap)(blocks => this.combineSupportBlocks(blocks)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(([blocks, supportedBlocks]) => this.createALookupMapForSupportedBlocks(blocks, supportedBlocks)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(({
      blocks,
      supportedBlocksMap
    }) => this.findAndMarshalBlocksComponent(blocks, supportedBlocksMap)), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.mergeMap)(blocks => this.addBlocksToEditorJs(blocks).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(() => blocks))));
    clearBlocksFromEditorJs(blocks) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.forkJoin)([(0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(blocks), this.editorJsService.clearBlocks()]);
    }
    determineToloadDefaultBlocks(blocks) {
      return blocks.length > 0 ? blocks : this.loadDefaultBlocks();
    }
    loadDefaultBlocks() {
      return [{
        blockId: 'tmdjr',
        sortIndex: 0,
        componentInstanceName: 'HeaderBlockComponent',
        dataClean: "Let's get started... 🚀",
        savedAction: 'h1'
      }];
    }
    removeDuplicateBlocksWithSameIds(blocks) {
      return Array.from(new Map(blocks.map(block => [block.blockId, block])).values());
    }
    sortBlocks(blocks) {
      return blocks.sort((a, b) => a.sortIndex - b.sortIndex);
    }
    combineSupportBlocks(blocks) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.combineLatest)([(0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(blocks), this.supportedBlocks$]);
    }
    createALookupMapForSupportedBlocks(blocks, supportedBlocks) {
      return {
        blocks,
        supportedBlocksMap: new Map(supportedBlocks.map(sb => [sb.componentInstanceName, sb.component]))
      };
    }
    findAndMarshalBlocksComponent(blocks, supportedBlocksMap) {
      return blocks.map(block => ({
        ...block,
        component: supportedBlocksMap.get(block.componentInstanceName) ?? HeaderBlockComponent
      }));
    }
    addBlocksToEditorJs(blocks) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.combineLatest)(blocks.map(block => this.editorJsService.addBlockComponent(block, false)));
    }
    static ɵfac = function NgxEditorJs2Service_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2Service)();
    };
    static ɵprov = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: NgxEditorJs2Service,
      factory: NgxEditorJs2Service.ɵfac,
      providedIn: 'root'
    });
  }
  return NgxEditorJs2Service;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let EditorJsComponent = /*#__PURE__*/(() => {
  class EditorJsComponent {
    editorJsService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(EditorJsService);
    ngxEditorJs2Service = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(NgxEditorJs2Service);
    bootstrapEditorJs = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "bootstrapEditorJs"
    }] : []));
    blocks = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required({
      ...(ngDevMode ? {
        debugName: "blocks"
      } : {}),
      transform: value => this.ngxEditorJs2Service.blocksToLoad.next(value)
    });
    ngxEditor = _angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild.required('ngxEditor', {
      read: _angular_core__WEBPACK_IMPORTED_MODULE_0__.ViewContainerRef
    });
    constructor() {
      (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.effect)(() => {
        this.editorJsService.setNgxEditor(this.ngxEditor());
      });
    }
    drop(event) {
      void (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.lastValueFrom)(this.editorJsService.moveBlockComponentPosition(event.previousIndex, event.currentIndex).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(() => this.editorJsService.formGroup.updateValueAndValidity())));
    }
    static ɵfac = function EditorJsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || EditorJsComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: EditorJsComponent,
      selectors: [["editor-js"]],
      viewQuery: function EditorJsComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuerySignal"](ctx.ngxEditor, _c3, 5, _angular_core__WEBPACK_IMPORTED_MODULE_0__.ViewContainerRef);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        bootstrapEditorJs: [1, "bootstrapEditorJs"],
        blocks: [1, "blocks"]
      },
      decls: 3,
      vars: 0,
      consts: [["ngxEditor", ""], ["cdkDropList", "", 1, "block-list", 3, "cdkDropListDropped"]],
      template: function EditorJsComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("cdkDropListDropped", function EditorJsComponent_Template_div_cdkDropListDropped_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.drop($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainer"](1, null, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      },
      dependencies: [_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.CdkDropList],
      styles: ["[_nghost-%COMP%]{display:block}[_nghost-%COMP%]   .block-list[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1fr);gap:32px;min-height:60px}"]
    });
  }
  return EditorJsComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let ToolbarInlineComponent = /*#__PURE__*/(() => {
  class ToolbarInlineComponent {
    selection = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "selection"
    }] : []));
    closeOverlayEmitter = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    showURLInputField = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(false, ...(ngDevMode ? [{
      debugName: "showURLInputField"
    }] : []));
    range;
    url = '';
    options = [['bold', 'format_bold', 'Bold'], ['italic', 'format_italic', 'Italic'], ['underline', 'format_underlined', 'Underline'], ['strikeThrough', 'strikethrough_s', 'Strikethrough'], ['mark', 'format_color_fill', 'Highlight'], ['link', 'link', 'Link'], ['code', 'code', 'Inline code'], ['removeFormat', 'format_clear', 'Clear formatting']];
    validLink() {
      return /^(https?:\/\/|mailto:|tel:|\/|#|\.\.?\/)/i.test(this.url.trim());
    }
    applyLink() {
      if (this.validLink()) this.run('createLink');
    }
    parent(range) {
      const node = range.commonAncestorContainer;
      return node instanceof Element ? node : node.parentElement;
    }
    active(command) {
      const selection = this.selection();
      if (!selection.rangeCount) return false;
      if (['link', 'code', 'mark'].includes(command)) {
        return !!this.parent(selection.getRangeAt(0))?.closest(command === 'link' ? 'a' : command);
      }
      return document.queryCommandState?.(command) ?? false;
    }
    run(command) {
      const selection = this.selection();
      const range = this.range ?? selection.getRangeAt(0).cloneRange();
      const parent = this.parent(range);
      const editor = parent?.closest('[contenteditable]');
      if (!editor) return;
      if (command === 'link') {
        this.range = range;
        this.url = parent?.closest('a')?.getAttribute('href') ?? '';
        this.showURLInputField.set(true);
        return;
      }
      editor.focus();
      selection.removeAllRanges();
      selection.addRange(range);
      if (command === 'mark' || command === 'code') {
        const existing = parent?.closest(command);
        if (existing) existing.replaceWith(...existing.childNodes);else {
          const element = document.createElement(command);
          if (command === 'code') element.className = 'inline-code';
          element.append(range.extractContents());
          range.insertNode(element);
        }
      } else if (command === 'removeFormat') {
        document.execCommand('removeFormat');
        document.execCommand('unlink');
        for (const tag of ['mark', 'code']) {
          const wrapper = parent?.closest(tag);
          if (wrapper) wrapper.replaceWith(...wrapper.childNodes);
        }
      } else document.execCommand(command, false, this.url.trim());
      editor.dispatchEvent(new Event('input', {
        bubbles: true
      }));
      this.closeOverlayEmitter.emit();
    }
    static ɵfac = function ToolbarInlineComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ToolbarInlineComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ToolbarInlineComponent,
      selectors: [["toolbar-inline"]],
      inputs: {
        selection: [1, "selection"]
      },
      outputs: {
        closeOverlayEmitter: "closeOverlay"
      },
      decls: 2,
      vars: 1,
      consts: [[1, "popup"], ["role", "group", "aria-label", "Format selection", 1, "popup"], [1, "popup", 3, "ngSubmit"], ["type", "text", "name", "url", "placeholder", "https://", 3, "ngModelChange", "ngModel"], ["type", "submit", 3, "disabled"], ["type", "button", 3, "click"], ["role", "group", "aria-label", "Format selection", 1, "popup", 3, "mousedown"], ["type", "button", 3, "title"], ["type", "button", 3, "click", "title"]],
      template: function ToolbarInlineComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](0, ToolbarInlineComponent_Conditional_0_Template, 8, 2, "form", 0)(1, ToolbarInlineComponent_Conditional_1_Template, 3, 0, "div", 1);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx.showURLInputField() ? 0 : 1);
        }
      },
      dependencies: [_angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIcon, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgForm],
      styles: [_c2, ".popup[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px;max-width:calc(100vw - 24px);align-items:center;padding:5px 10px}div.popup[_ngcontent-%COMP%]{width:430px;gap:clamp(2px,1vw,16px)}div[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:auto}label[_ngcontent-%COMP%]{display:grid;flex:1 1 320px;font-size:13px;min-width:0}input[_ngcontent-%COMP%]{font-size:16px;font-weight:400;padding:4px}form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding-inline:20px;border:var(--border);color:var(--link)}button[type=submit][_ngcontent-%COMP%]{background:var(--ngx-color-action, #2249ca);color:var(--ngx-color-on-action, #fff);box-shadow:var(--ngx-depth)}"]
    });
  }
  return ToolbarInlineComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let ToolbarInlineService = /*#__PURE__*/(() => {
  class ToolbarInlineService {
    overlay = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_cdk_overlay__WEBPACK_IMPORTED_MODULE_7__.Overlay);
    overlayRef;
    close() {
      this.overlayRef?.dispose();
      this.overlayRef = undefined;
    }
    determineToDisplayInlineToolbarBlock(_event) {
      if (this.overlayRef?.overlayElement.contains(document.activeElement)) return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(false);
      this.close();
      const selection = window.getSelection();
      if (!selection?.rangeCount || selection.isCollapsed) return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(false);
      const range = selection.getRangeAt(0);
      const node = range.commonAncestorContainer;
      const parent = node instanceof Element ? node : node.parentElement;
      if (!parent?.closest('ngx-editor-js2 [contenteditable]') || parent.closest('.no-toolbar-inline')) return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(false);
      const ref = this.overlay.create({
        hasBackdrop: true,
        backdropClass: 'cdk-overlay-transparent-backdrop',
        scrollStrategy: this.overlay.scrollStrategies.close(),
        positionStrategy: this.overlay.position().flexibleConnectedTo(range.getBoundingClientRect()).withViewportMargin(12).withPush(true).withPositions([{
          originX: 'start',
          originY: 'top',
          overlayX: 'start',
          overlayY: 'bottom',
          offsetY: -8
        }, {
          originX: 'start',
          originY: 'bottom',
          overlayX: 'start',
          overlayY: 'top',
          offsetY: 8
        }])
      });
      this.overlayRef = ref;
      const toolbar = ref.attach(new _angular_cdk_portal__WEBPACK_IMPORTED_MODULE_10__.ComponentPortal(ToolbarInlineComponent));
      toolbar.setInput('selection', selection);
      (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.merge)(ref.backdropClick(), toolbar.instance.closeOverlayEmitter, ref.keydownEvents().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.filter)(event => event.key === 'Escape'))).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(ref.detachments())).subscribe(() => {
        this.close();
        selection.removeAllRanges();
      });
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(true);
    }
    static ɵfac = function ToolbarInlineService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ToolbarInlineService)();
    };
    static ɵprov = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: ToolbarInlineService,
      factory: ToolbarInlineService.ɵfac,
      providedIn: 'root'
    });
  }
  return ToolbarInlineService;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let NgxEditorJs2Component = /*#__PURE__*/(() => {
  class NgxEditorJs2Component {
    inlineToolbarService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(ToolbarInlineService);
    editorJsService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(EditorJsService);
    ngxEditorJs2Service = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(NgxEditorJs2Service);
    constructor() {
      this.editorJsService.formGroup.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.debounceTime)(500), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.switchMap)(() => this.editorJsService.getBlocks$()), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(blocks => this.formChanged.emit(blocks)), (0,_angular_core_rxjs_interop__WEBPACK_IMPORTED_MODULE_3__.takeUntilDestroyed)()).subscribe();
    }
    ngOnDestroy() {
      this.inlineToolbarService.close();
    }
    blocks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)([], ...(ngDevMode ? [{
      debugName: "blocks"
    }] : []));
    // Allows the parent component to request the current blocks
    blocksRequested = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)();
    requestBlocks = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required({
      ...(ngDevMode ? {
        debugName: "requestBlocks"
      } : {}),
      transform: value => value && this.blocksRequested.emit(this.editorJsService.getBlocks$())
    });
    // Tells the parent component when the form has changed
    formChanged = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)();
    bootstrapEditorJs$ = (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.combineLatest)([this.ngxEditorJs2Service.loadBlocks$, (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.fromEvent)(document, 'selectionchange').pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.debounceTime)(200), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.switchMap)(event => this.inlineToolbarService.determineToDisplayInlineToolbarBlock(event)))]);
    static ɵfac = function NgxEditorJs2Component_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2Component)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: NgxEditorJs2Component,
      selectors: [["ngx-editor-js2"]],
      inputs: {
        blocks: [1, "blocks"],
        requestBlocks: [1, "requestBlocks"]
      },
      outputs: {
        blocksRequested: "blocksRequested",
        formChanged: "formChanged"
      },
      decls: 2,
      vars: 4,
      consts: [[3, "blocks", "bootstrapEditorJs"]],
      template: function NgxEditorJs2Component_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "editor-js", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](1, "async");
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("blocks", ctx.blocks())("bootstrapEditorJs", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](1, 2, ctx.bootstrapEditorJs$));
        }
      },
      dependencies: [EditorJsComponent, _angular_common__WEBPACK_IMPORTED_MODULE_9__.AsyncPipe],
      styles: ["[_nghost-%COMP%]{display:block;min-width:0}"]
    });
  }
  return NgxEditorJs2Component;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let HeaderBlockClientComponent = /*#__PURE__*/(() => {
  class HeaderBlockClientComponent {
    value = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "value"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "savedAction"
    }] : []));
    static ɵfac = function HeaderBlockClientComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || HeaderBlockClientComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: HeaderBlockClientComponent,
      selectors: [["header-block-client"]],
      inputs: {
        value: [1, "value"],
        savedAction: [1, "savedAction"]
      },
      decls: 6,
      vars: 1,
      consts: [[3, "innerHTML"]],
      template: function HeaderBlockClientComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditionalCreate"](0, HeaderBlockClientComponent_Case_0_Template, 1, 1, "h2", 0)(1, HeaderBlockClientComponent_Case_1_Template, 1, 1, "h3", 0)(2, HeaderBlockClientComponent_Case_2_Template, 1, 1, "h4", 0)(3, HeaderBlockClientComponent_Case_3_Template, 1, 1, "h5", 0)(4, HeaderBlockClientComponent_Case_4_Template, 1, 1, "h6", 0)(5, HeaderBlockClientComponent_Case_5_Template, 1, 1, "h1", 0);
        }
        if (rf & 2) {
          let tmp_0_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"]((tmp_0_0 = ctx.savedAction()) === "h2" ? 0 : tmp_0_0 === "h3" ? 1 : tmp_0_0 === "h4" ? 2 : tmp_0_0 === "h5" ? 3 : tmp_0_0 === "h6" ? 4 : 5);
        }
      },
      styles: [_c4],
      changeDetection: 0
    });
  }
  return HeaderBlockClientComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
const paragraphStyles = ['small', 'medium', 'large', 'title-small', 'title-medium', 'title-large'];
let ParagraphBlockClientComponent = /*#__PURE__*/(() => {
  class ParagraphBlockClientComponent {
    value = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(...(ngDevMode ? [{
      debugName: "value"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(...(ngDevMode ? [undefined, {
      debugName: "savedAction"
    }] : []));
    paragraphStyle = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => {
      const action = this.savedAction();
      return action && paragraphStyles.includes(action) ? action : 'medium';
    }, ...(ngDevMode ? [{
      debugName: "paragraphStyle"
    }] : []));
    static ɵfac = function ParagraphBlockClientComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ParagraphBlockClientComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ParagraphBlockClientComponent,
      selectors: [["paragraph-block-client"]],
      inputs: {
        value: [1, "value"],
        savedAction: [1, "savedAction"]
      },
      decls: 1,
      vars: 3,
      consts: [[3, "innerHTML"]],
      template: function ParagraphBlockClientComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomElement"](0, "p", 0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassMap"](ctx.paragraphStyle());
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdomProperty"]("innerHTML", ctx.value(), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
        }
      },
      styles: [_c5],
      changeDetection: 0
    });
  }
  return ParagraphBlockClientComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
const builtInClients = {
  HeaderBlockComponent: HeaderBlockClientComponent,
  ParagraphBlockComponent: ParagraphBlockClientComponent
};
let NgxEditorJs2ViewerComponent = /*#__PURE__*/(() => {
  class NgxEditorJs2ViewerComponent {
    blocks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(null, ...(ngDevMode ? [{
      debugName: "blocks"
    }] : []));
    customClients = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)({}, ...(ngDevMode ? [{
      debugName: "customClients"
    }] : []));
    orderedBlocks = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => {
      const occurrences = new Map();
      return (this.blocks() ?? []).map(block => {
        const id = typeof block?.blockId === 'string' ? block.blockId : '';
        const occurrence = occurrences.get(id) ?? 0;
        occurrences.set(id, occurrence + 1);
        return {
          key: `${occurrence}:${id}`,
          sortIndex: Number.isFinite(block?.sortIndex) ? block.sortIndex : Infinity,
          componentInstanceName: block?.componentInstanceName,
          inputs: typeof block?.dataClean === 'string' ? {
            value: block.dataClean,
            savedAction: typeof block.savedAction === 'string' ? block.savedAction : undefined
          } : null
        };
      }).sort((a, b) => a.sortIndex - b.sortIndex);
    }, ...(ngDevMode ? [{
      debugName: "orderedBlocks"
    }] : []));
    clients = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.computed)(() => new Map(Object.entries({
      ...this.customClients(),
      ...builtInClients
    })), ...(ngDevMode ? [{
      debugName: "clients"
    }] : []));
    static ɵfac = function NgxEditorJs2ViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2ViewerComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: NgxEditorJs2ViewerComponent,
      selectors: [["ngx-editor-js2-viewer"]],
      inputs: {
        blocks: [1, "blocks"],
        customClients: [1, "customClients"]
      },
      decls: 2,
      vars: 0,
      consts: [[1, "block-placeholder"], [3, "ngComponentOutlet", "ngComponentOutletInputs"]],
      template: function NgxEditorJs2ViewerComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](0, NgxEditorJs2ViewerComponent_For_1_Template, 2, 1, null, null, _forTrack3);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx.orderedBlocks());
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.NgComponentOutlet],
      styles: ["[_nghost-%COMP%]{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;overflow-wrap:anywhere}.block-placeholder[_ngcontent-%COMP%]{margin:0;padding:20px;border-radius:var(--ngx-radius, 10px);background:var(--ngx-color-surface-low, #eef1f8);color:var(--ngx-color-muted, #45546b)}"],
      changeDetection: 0
    });
  }
  return NgxEditorJs2ViewerComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();

/*
 * Public API Surface of ngx-editor-js2
 */

/**
 * Generated bundle index. Do not edit.
 */


//# sourceMappingURL=tmdjr-ngx-editor-js2.mjs.map

/***/ }

}])
//# sourceMappingURL=43.js.map