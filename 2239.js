(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[2239],{

/***/ 52239
/*!***************************************************************************************!*\
  !*** ./dist/ngx-editor-js2-blockquotes/fesm2022/tmdjr-ngx-editor-js2-blockquotes.mjs ***!
  \***************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NgxEditorJs2BlockquotesClientComponent: () => (/* binding */ NgxEditorJs2BlockquotesClientComponent),
/* harmony export */   NgxEditorJs2BlockquotesComponent: () => (/* binding */ NgxEditorJs2BlockquotesComponent)
/* harmony export */ });
/* harmony import */ var _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/cdk/drag-drop */ 8778);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 11674);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 51356);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 14332);
/* harmony import */ var _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tmdjr/ngx-editor-js2 */ 97023);








const _c0 = "[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;font:400 16px/1.5 var(--ngx-font-body, system-ui, sans-serif);color:var(--ngx-color-text, #152340);--edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--field-edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);--radius: var(--ngx-radius, 10px);--surface: var(--ngx-color-surface, #fff);--ink: var(--ngx-color-text, #152340);--link: var(--ngx-color-secondary, #2148bd);--muted: var(--ngx-color-muted, #45546b);--tint: var(--ngx-color-tint, #e4ebfc);--mint: var(--ngx-color-mint, #dcece6);--deep: var(--ngx-color-deep, #142342);--on-tint: var(--ink)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%], [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]{--on-tint: var(--deep)}*[_ngcontent-%COMP%]{box-sizing:border-box}.card[_ngcontent-%COMP%]{background:var(--surface);border:var(--edge);border-radius:var(--radius);padding:clamp(14px,3%,24px)}button[_ngcontent-%COMP%]{cursor:pointer;border:0;color:var(--link);background:transparent;font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);display:inline-flex;gap:8px;align-items:center;justify-content:center;min-height:40px;border-radius:var(--radius);padding:6px 12px}button[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:default}button[_ngcontent-%COMP%]:enabled:hover{background:var(--tint);color:var(--on-tint)}.primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%]{min-width:min(112px,45%);padding-inline:20px;border:var(--field-edge)}.primary[_ngcontent-%COMP%]{color:var(--ngx-color-on-action, #fff);background:var(--ngx-color-action, #2249ca);border:var(--ngx-action-border, 1px solid transparent);box-shadow:var(--ngx-depth, none)}.primary[_ngcontent-%COMP%]:enabled:hover{background:var(--ngx-color-action-hover, #163596);color:var(--ngx-color-on-action, #fff)}.actions[_ngcontent-%COMP%]{display:flex;gap:14px;align-items:center;justify-content:flex-end;flex-wrap:wrap;margin-top:20px}mat-icon[_ngcontent-%COMP%]{flex:none;font-size:20px;width:20px;height:20px}.eyebrow[_ngcontent-%COMP%]{font:500 13px/20px var(--ngx-font-mono, monospace);text-transform:uppercase;color:var(--link);margin:0}.unavailable[_ngcontent-%COMP%]{margin:0;display:flex;gap:14px;align-items:center;min-height:68px;padding:16px 20px;background:var(--ngx-color-surface-low, #eef1f8);color:var(--muted);border:var(--edge);border-radius:var(--radius);font-size:15px}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:3px}";
const _c1 = "[_nghost-%COMP%]{display:flex;flex-direction:column;min-width:0}blockquote[_ngcontent-%COMP%]{margin:0;position:relative;padding-left:2.15em;border-left:5px solid var(--link);font:400 1.9375rem/1.38 var(--ngx-font-heading, Georgia, serif)}blockquote[_ngcontent-%COMP%]:before{content:\"\\201d\";font:700 1.5em/1 Georgia,serif;color:var(--link);position:absolute;left:.4em;top:0}.medium[_ngcontent-%COMP%]{font:400 18px/1.55 var(--ngx-font-body, system-ui, sans-serif)}.display-small[_ngcontent-%COMP%]{font-size:1.5rem}[contenteditable][_ngcontent-%COMP%]{min-height:1.5em}[data-ngx-theme^=\"rewind\"][_nghost-%COMP%]   .display-small[_ngcontent-%COMP%], [data-ngx-theme^=\"rewind\"]   [_nghost-%COMP%]   .display-small[_ngcontent-%COMP%]{font-size:1.625rem;line-height:1.55}";
let NgxEditorJs2BlockquotesComponent = /*#__PURE__*/(() => {
  class NgxEditorJs2BlockquotesComponent {
    sortIndex = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(0, ...(ngDevMode ? [{
      debugName: "sortIndex"
    }] : []));
    componentInstanceName = 'NgxEditorJs2BlockquotesComponent';
    autofocus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(true, ...(ngDevMode ? [{
      debugName: "autofocus"
    }] : []));
    formGroup = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "formGroup"
    }] : []));
    formControlName = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "formControlName"
    }] : []));
    blockOptionActions = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)([{
      action: 'medium',
      icon: 'density_small'
    }, {
      action: 'display-small',
      icon: 'density_medium'
    }, {
      action: 'display-large',
      icon: 'density_large'
    }], ...(ngDevMode ? [{
      debugName: "blockOptionActions"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('display-large', ...(ngDevMode ? [{
      debugName: "savedAction"
    }] : []));
    actionCallbackBind = this.actionCallback.bind(this);
    actionCallback(action, updateFormValue = true) {
      this.savedAction.update(() => action);
      updateFormValue && this.formGroup().updateValueAndValidity();
    }
    static ɵfac = function NgxEditorJs2BlockquotesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2BlockquotesComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: NgxEditorJs2BlockquotesComponent,
      selectors: [["ngx-editor-js2-blockquotes"]],
      hostAttrs: [1, "cdk-drag-animating"],
      inputs: {
        sortIndex: [1, "sortIndex"],
        autofocus: [1, "autofocus"],
        formGroup: [1, "formGroup"],
        formControlName: [1, "formControlName"],
        blockOptionActions: [1, "blockOptionActions"]
      },
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵHostDirectivesFeature"]([_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_0__.CdkDrag])],
      decls: 2,
      vars: 8,
      consts: [[3, "formGroup"], ["controlAccessor", "", "contentEditable", "", "toolbarFab", "", "cleanPasteData", "", 3, "ngClass", "defaultValue", "actionCallback", "autofocus", "blockOptionActions", "formControlName", "componentContextPositionIndex"]],
      template: function NgxEditorJs2BlockquotesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "blockquote", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
        }
        if (rf & 2) {
          let tmp_2_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx.formGroup());
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngClass", ctx.savedAction())("defaultValue", (tmp_2_0 = ctx.formGroup().get(ctx.formControlName())) == null ? null : tmp_2_0.value)("actionCallback", ctx.actionCallbackBind)("autofocus", ctx.autofocus())("blockOptionActions", ctx.blockOptionActions())("formControlName", ctx.formControlName())("componentContextPositionIndex", ctx.sortIndex());
        }
      },
      dependencies: [_angular_forms__WEBPACK_IMPORTED_MODULE_3__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_4__.ControlAccessorDirective, _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_4__.AutofocusDirective, _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_4__.ToolbarFabDirective, _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_4__.CleanPasteDataDirective, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgClass],
      styles: ["[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;font:400 16px/1.5 var(--ngx-font-body, system-ui, sans-serif);color:var(--ngx-color-text, #152340);--edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--field-edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);--radius: var(--ngx-radius, 10px);--surface: var(--ngx-color-surface, #fff);--ink: var(--ngx-color-text, #152340);--link: var(--ngx-color-secondary, #2148bd);--muted: var(--ngx-color-muted, #45546b);--tint: var(--ngx-color-tint, #e4ebfc);--mint: var(--ngx-color-mint, #dcece6);--deep: var(--ngx-color-deep, #142342);--on-tint: var(--ink)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%], [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]{--on-tint: var(--deep)}*[_ngcontent-%COMP%]{box-sizing:border-box}.card[_ngcontent-%COMP%]{background:var(--surface);border:var(--edge);border-radius:var(--radius);padding:clamp(14px,3%,24px)}button[_ngcontent-%COMP%]{cursor:pointer;border:0;color:var(--link);background:transparent;font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);display:inline-flex;gap:8px;align-items:center;justify-content:center;min-height:40px;border-radius:var(--radius);padding:6px 12px}button[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:default}button[_ngcontent-%COMP%]:enabled:hover{background:var(--tint);color:var(--on-tint)}.primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%]{min-width:min(112px,45%);padding-inline:20px;border:var(--field-edge)}.primary[_ngcontent-%COMP%]{color:var(--ngx-color-on-action, #fff);background:var(--ngx-color-action, #2249ca);border:var(--ngx-action-border, 1px solid transparent);box-shadow:var(--ngx-depth, none)}.primary[_ngcontent-%COMP%]:enabled:hover{background:var(--ngx-color-action-hover, #163596);color:var(--ngx-color-on-action, #fff)}.actions[_ngcontent-%COMP%]{display:flex;gap:14px;align-items:center;justify-content:flex-end;flex-wrap:wrap;margin-top:20px}mat-icon[_ngcontent-%COMP%]{flex:none;font-size:20px;width:20px;height:20px}.eyebrow[_ngcontent-%COMP%]{font:500 13px/20px var(--ngx-font-mono, monospace);text-transform:uppercase;color:var(--link);margin:0}.unavailable[_ngcontent-%COMP%]{margin:0;display:flex;gap:14px;align-items:center;min-height:68px;padding:16px 20px;background:var(--ngx-color-surface-low, #eef1f8);color:var(--muted);border:var(--edge);border-radius:var(--radius);font-size:15px}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:3px}", "[_nghost-%COMP%]{display:flex;flex-direction:column;min-width:0}blockquote[_ngcontent-%COMP%]{margin:0;position:relative;padding-left:2.15em;border-left:5px solid var(--link);font:400 1.9375rem/1.38 var(--ngx-font-heading, Georgia, serif)}blockquote[_ngcontent-%COMP%]:before{content:\"\\201d\";font:700 1.5em/1 Georgia,serif;color:var(--link);position:absolute;left:.4em;top:0}.medium[_ngcontent-%COMP%]{font:400 18px/1.55 var(--ngx-font-body, system-ui, sans-serif)}.display-small[_ngcontent-%COMP%]{font-size:1.5rem}[contenteditable][_ngcontent-%COMP%]{min-height:1.5em}[data-ngx-theme^=\"rewind\"][_nghost-%COMP%]   .display-small[_ngcontent-%COMP%], [data-ngx-theme^=\"rewind\"]   [_nghost-%COMP%]   .display-small[_ngcontent-%COMP%]{font-size:1.625rem;line-height:1.55}"]
    });
  }
  return NgxEditorJs2BlockquotesComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let NgxEditorJs2BlockquotesClientComponent = /*#__PURE__*/(() => {
  class NgxEditorJs2BlockquotesClientComponent {
    value = _angular_core__WEBPACK_IMPORTED_MODULE_2__.input.required(...(ngDevMode ? [{
      debugName: "value"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.input)(...(ngDevMode ? [undefined, {
      debugName: "savedAction"
    }] : []));
    static ɵfac = function NgxEditorJs2BlockquotesClientComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2BlockquotesClientComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: NgxEditorJs2BlockquotesClientComponent,
      selectors: [["ngx-editor-js2-blockquotes-client"]],
      inputs: {
        value: [1, "value"],
        savedAction: [1, "savedAction"]
      },
      decls: 1,
      vars: 3,
      consts: [[3, "innerHTML"]],
      template: function NgxEditorJs2BlockquotesClientComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElement"](0, "blockquote", 0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassMap"](ctx.savedAction() || "display-large");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomProperty"]("innerHTML", ctx.value(), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeHtml"]);
        }
      },
      styles: [_c0, _c1],
      changeDetection: 0
    });
  }
  return NgxEditorJs2BlockquotesClientComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();

/*
 * Public API Surface of ngx-editor-js2-blockquotes
 */

/**
 * Generated bundle index. Do not edit.
 */



/***/ }

}])
//# sourceMappingURL=2239.js.map