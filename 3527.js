(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[3527],{

/***/ 53527
/*!**********************************************************************!*\
  !*** ./projects/demo/src/app/components/client-preview.component.ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ClientPreviewComponent: () => (/* binding */ ClientPreviewComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 11674);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 51356);
/* harmony import */ var ngx_editor_js2_blockquotes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ngx-editor-js2-blockquotes */ 34485);
/* harmony import */ var ngx_editor_js2_codemirror__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ngx-editor-js2-codemirror */ 68691);
/* harmony import */ var ngx_editor_js2_image__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ngx-editor-js2-image */ 64980);
/* harmony import */ var ngx_editor_js2_mermaidjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ngx-editor-js2-mermaidjs */ 3381);
/* harmony import */ var ngx_editor_js2_mfe_loader__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ngx-editor-js2-mfe-loader */ 20175);
/* harmony import */ var ngx_editor_js2_panel__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ngx-editor-js2-panel */ 29607);
/* harmony import */ var ngx_editor_js2_pop_quiz__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ngx-editor-js2-pop-quiz */ 41380);










const _forTrack0 = ($index, $item) => $item.id;
function ClientPreviewComponent_For_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainer"](0);
  }
}
function ClientPreviewComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](0, ClientPreviewComponent_For_5_ng_container_0_Template, 1, 0, "ng-container", 0);
  }
  if (rf & 2) {
    const entry_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngComponentOutlet", entry_r1.component)("ngComponentOutletInputs", entry_r1.inputs);
  }
}
const renderers = new Map([['NgxEditorJs2BlockquotesComponent', ngx_editor_js2_blockquotes__WEBPACK_IMPORTED_MODULE_2__.NgxEditorJs2BlockquotesClientComponent], ['NgxEditorJs2CodemirrorComponent', ngx_editor_js2_codemirror__WEBPACK_IMPORTED_MODULE_3__.NgxEditorJs2CodemirrorClientComponent], ['NgxEditorJs2ImageComponent', ngx_editor_js2_image__WEBPACK_IMPORTED_MODULE_4__.NgxEditorJs2ImageClientComponent], ['NgxEditorJs2MermaidjsComponent', ngx_editor_js2_mermaidjs__WEBPACK_IMPORTED_MODULE_5__.NgxEditorJs2MermaidjsClientComponent], ['NgxEditorJs2MfeLoaderComponent', ngx_editor_js2_mfe_loader__WEBPACK_IMPORTED_MODULE_6__.NgxEditorJs2MfeLoaderClientComponent], ['NgxEditorJs2PanelComponent', ngx_editor_js2_panel__WEBPACK_IMPORTED_MODULE_7__.NgxEditorJs2PanelClientComponent], ['NgxEditorJs2PopQuizComponent', ngx_editor_js2_pop_quiz__WEBPACK_IMPORTED_MODULE_8__.NgxEditorJs2PopQuizClientComponent]]);
const disabledMfeExample = {
  blockId: 'client-demo-disabled-mfe',
  sortIndex: Number.POSITIVE_INFINITY,
  componentInstanceName: 'NgxEditorJs2MfeLoaderComponent',
  dataClean: '{"url":"https://example.invalid/remoteEntry.js","remoteName":"Widget","exposedModule":"Widget"}'
};
let ClientPreviewComponent = /*#__PURE__*/(() => {
  class ClientPreviewComponent {
    blocks = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "blocks"
    }] : []));
    entries = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => [...this.blocks(), disabledMfeExample].sort((a, b) => a.sortIndex - b.sortIndex).flatMap(({
      blockId,
      componentInstanceName,
      dataClean,
      savedAction
    }) => {
      const component = renderers.get(componentInstanceName);
      return component ? [{
        id: blockId,
        component,
        inputs: {
          value: dataClean,
          savedAction
        }
      }] : [];
    }), ...(ngDevMode ? [{
      debugName: "entries"
    }] : []));
    static ɵfac = function ClientPreviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ClientPreviewComponent)();
    };
    static ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: ClientPreviewComponent,
      selectors: [["app-client-preview"]],
      inputs: {
        blocks: [1, "blocks"]
      },
      decls: 6,
      vars: 0,
      consts: [[4, "ngComponentOutlet", "ngComponentOutletInputs"]],
      template: function ClientPreviewComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Read-only block preview");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "This preview shows the add-on blocks only. Try answering the quiz.");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](4, ClientPreviewComponent_For_5_Template, 1, 2, "ng-container", null, _forTrack0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](ctx.entries());
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.NgComponentOutlet],
      encapsulation: 2,
      changeDetection: 0
    });
  }
  return ClientPreviewComponent;
})();

/***/ }

}])
//# sourceMappingURL=3527.js.map