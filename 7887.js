(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[7887],{

/***/ 57887
/*!***************************************************************************!*\
  !*** ./dist/ngx-editor-js2-image/fesm2022/tmdjr-ngx-editor-js2-image.mjs ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NgxEditorJs2ImageClientComponent: () => (/* binding */ NgxEditorJs2ImageClientComponent),
/* harmony export */   NgxEditorJs2ImageComponent: () => (/* binding */ NgxEditorJs2ImageComponent)
/* harmony export */ });
/* harmony import */ var _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/cdk/drag-drop */ 8778);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 51356);
/* harmony import */ var _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tmdjr/ngx-editor-js2 */ 97023);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 14332);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/icon */ 81836);








const _forTrack0 = ($index, $item) => $item[0];
function ImageConfigComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ImageConfigComponent_For_10_Template_button_click_0_listener() {
      const alignmentOption_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.alignment.set(alignmentOption_r2[0]));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const alignmentOption_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("aria-pressed", ctx_r2.alignment() === alignmentOption_r2[0]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", alignmentOption_r2[1], " ");
  }
}
function ImageConfigComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "image");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function ImageConfigComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Image unavailable.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function ImageConfigComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "img", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("error", function ImageConfigComponent_Conditional_19_Template_img_error_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.failed.set(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", ctx_r2.form.controls.url.value.trim(), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"])("alt", ctx_r2.form.controls.title.value);
  }
}
function NgxEditorJs2ImageClientComponent_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p", 0)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "info");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Image unavailable.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function NgxEditorJs2ImageClientComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 2)(1, "img", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("error", function NgxEditorJs2ImageClientComponent_Conditional_0_Conditional_1_Template_img_error_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.failed.set(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const image_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassMap"](ctx_r1.savedAction() || "flex-start");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", image_r3.url, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"])("alt", image_r3.title)("title", image_r3.title);
  }
}
function NgxEditorJs2ImageClientComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](0, NgxEditorJs2ImageClientComponent_Conditional_0_Conditional_0_Template, 4, 0, "p", 0)(1, NgxEditorJs2ImageClientComponent_Conditional_0_Conditional_1_Template, 2, 5, "div", 1);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx_r1.failed() ? 0 : 1);
  }
}
function NgxEditorJs2ImageClientComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p", 0)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "info");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Image unavailable.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
const _c0 = "[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;font:400 16px/1.5 var(--ngx-font-body, system-ui, sans-serif);color:var(--ngx-color-text, #152340);--edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--field-edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);--radius: var(--ngx-radius, 10px);--surface: var(--ngx-color-surface, #fff);--ink: var(--ngx-color-text, #152340);--link: var(--ngx-color-secondary, #2148bd);--muted: var(--ngx-color-muted, #45546b);--tint: var(--ngx-color-tint, #e4ebfc);--mint: var(--ngx-color-mint, #dcece6);--deep: var(--ngx-color-deep, #142342);--on-tint: var(--ink)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%], [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]{--on-tint: var(--deep)}*[_ngcontent-%COMP%]{box-sizing:border-box}.card[_ngcontent-%COMP%]{background:var(--surface);border:var(--edge);border-radius:var(--radius);padding:clamp(14px,3%,24px)}button[_ngcontent-%COMP%]{cursor:pointer;border:0;color:var(--link);background:transparent;font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);display:inline-flex;gap:8px;align-items:center;justify-content:center;min-height:40px;border-radius:var(--radius);padding:6px 12px}button[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:default}button[_ngcontent-%COMP%]:enabled:hover{background:var(--tint);color:var(--on-tint)}.primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%]{min-width:min(112px,45%);padding-inline:20px;border:var(--field-edge)}.primary[_ngcontent-%COMP%]{color:var(--ngx-color-on-action, #fff);background:var(--ngx-color-action, #2249ca);border:var(--ngx-action-border, 1px solid transparent);box-shadow:var(--ngx-depth, none)}.primary[_ngcontent-%COMP%]:enabled:hover{background:var(--ngx-color-action-hover, #163596);color:var(--ngx-color-on-action, #fff)}.actions[_ngcontent-%COMP%]{display:flex;gap:14px;align-items:center;justify-content:flex-end;flex-wrap:wrap;margin-top:20px}mat-icon[_ngcontent-%COMP%]{flex:none;font-size:20px;width:20px;height:20px}.eyebrow[_ngcontent-%COMP%]{font:500 13px/20px var(--ngx-font-mono, monospace);text-transform:uppercase;color:var(--link);margin:0}.unavailable[_ngcontent-%COMP%]{margin:0;display:flex;gap:14px;align-items:center;min-height:68px;padding:16px 20px;background:var(--ngx-color-surface-low, #eef1f8);color:var(--muted);border:var(--edge);border-radius:var(--radius);font-size:15px}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:3px}";
function NgxEditorJs2ImageComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "image-config", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("alignmentChange", function NgxEditorJs2ImageComponent_Conditional_1_Template_image_config_alignmentChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.savedAction.set($event));
    })("cancel", function NgxEditorJs2ImageComponent_Conditional_1_Template_image_config_cancel_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.cancel());
    })("imageValue", function NgxEditorJs2ImageComponent_Conditional_1_Template_image_config_imageValue_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.save($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", ctx_r1.value())("alignment", ctx_r1.savedAction());
  }
}
function NgxEditorJs2ImageComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "ngx-editor-js2-image-client", 3);
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", (tmp_2_0 = ctx_r1.formGroup().get(ctx_r1.formControlName())) == null ? null : tmp_2_0.value)("savedAction", ctx_r1.savedAction());
  }
}
function NgxEditorJs2ImageComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](0, NgxEditorJs2ImageComponent_Conditional_2_Conditional_0_Template, 1, 2, "ngx-editor-js2-image-client", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 4)(2, "button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function NgxEditorJs2ImageComponent_Conditional_2_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.edit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx_r1.value().url ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r1.value().url ? "Edit image" : "Add image", " ");
  }
}
let ImageConfigComponent = /*#__PURE__*/(() => {
  class ImageConfigComponent {
    value = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "value"
    }] : []));
    alignment = _angular_core__WEBPACK_IMPORTED_MODULE_1__.model.required(...(ngDevMode ? [{
      debugName: "alignment"
    }] : []));
    imageValue = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.output)();
    cancel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.output)();
    failed = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "failed"
    }] : []));
    options = [['flex-start', 'Left'], ['center', 'Center'], ['flex-end', 'Right'], ['stretch', 'Stretch']];
    form = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({
      url: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl('', {
        nonNullable: true,
        validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.pattern(/\S/)]
      }),
      title: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl('', {
        nonNullable: true,
        validators: [_angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.pattern(/\S/)]
      })
    });
    ngOnInit() {
      this.form.setValue(this.value());
    }
    save() {
      if (this.form.invalid) return;
      const {
        url,
        title
      } = this.form.getRawValue();
      this.imageValue.emit({
        url: url.trim(),
        title: title.trim()
      });
    }
    static ɵfac = function ImageConfigComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ImageConfigComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: ImageConfigComponent,
      selectors: [["image-config"]],
      inputs: {
        value: [1, "value"],
        alignment: [1, "alignment"]
      },
      outputs: {
        alignment: "alignmentChange",
        imageValue: "imageValue",
        cancel: "cancel"
      },
      decls: 20,
      vars: 5,
      consts: [[1, "card"], [3, "ngSubmit", "formGroup"], [1, "field"], ["formControlName", "url", "placeholder", "/assets/image.svg", 3, "input"], ["formControlName", "title", "placeholder", "Describe this image"], [1, "alignments"], ["type", "button"], [1, "actions"], ["type", "button", 1, "secondary", 3, "click"], ["type", "submit", 1, "primary", 3, "disabled"], [1, "preview"], ["role", "status"], [3, "src", "alt"], ["type", "button", 3, "click"], [3, "error", "src", "alt"]],
      template: function ImageConfigComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "form", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngSubmit", function ImageConfigComponent_Template_form_ngSubmit_1_listener() {
            return ctx.save();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "label", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Image URL");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "input", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("input", function ImageConfigComponent_Template_input_input_4_listener() {
            return ctx.failed.set(false);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "label", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, "Title");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](7, "input", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](9, ImageConfigComponent_For_10_Template, 2, 2, "button", 6, _forTrack0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 7)(12, "button", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ImageConfigComponent_Template_button_click_12_listener() {
            return ctx.cancel.emit();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13, "Cancel");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "button", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "Save");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](17, ImageConfigComponent_Conditional_17_Template, 2, 0, "mat-icon")(18, ImageConfigComponent_Conditional_18_Template, 2, 0, "span", 11)(19, ImageConfigComponent_Conditional_19_Template, 1, 2, "img", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](ctx.options);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx.form.invalid);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassMap"](ctx.alignment());
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](!ctx.form.controls.url.value.trim() ? 17 : ctx.failed() ? 18 : 19);
        }
      },
      dependencies: [_angular_forms__WEBPACK_IMPORTED_MODULE_3__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _angular_material_icon__WEBPACK_IMPORTED_MODULE_4__.MatIcon],
      styles: ["[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;font:400 16px/1.5 var(--ngx-font-body, system-ui, sans-serif);color:var(--ngx-color-text, #152340);--edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--field-edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);--radius: var(--ngx-radius, 10px);--surface: var(--ngx-color-surface, #fff);--ink: var(--ngx-color-text, #152340);--link: var(--ngx-color-secondary, #2148bd);--muted: var(--ngx-color-muted, #45546b);--tint: var(--ngx-color-tint, #e4ebfc);--mint: var(--ngx-color-mint, #dcece6);--deep: var(--ngx-color-deep, #142342);--on-tint: var(--ink)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%], [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]{--on-tint: var(--deep)}*[_ngcontent-%COMP%]{box-sizing:border-box}.card[_ngcontent-%COMP%]{background:var(--surface);border:var(--edge);border-radius:var(--radius);padding:clamp(14px,3%,24px)}button[_ngcontent-%COMP%]{cursor:pointer;border:0;color:var(--link);background:transparent;font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);display:inline-flex;gap:8px;align-items:center;justify-content:center;min-height:40px;border-radius:var(--radius);padding:6px 12px}button[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:default}button[_ngcontent-%COMP%]:enabled:hover{background:var(--tint);color:var(--on-tint)}.primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%]{min-width:min(112px,45%);padding-inline:20px;border:var(--field-edge)}.primary[_ngcontent-%COMP%]{color:var(--ngx-color-on-action, #fff);background:var(--ngx-color-action, #2249ca);border:var(--ngx-action-border, 1px solid transparent);box-shadow:var(--ngx-depth, none)}.primary[_ngcontent-%COMP%]:enabled:hover{background:var(--ngx-color-action-hover, #163596);color:var(--ngx-color-on-action, #fff)}.actions[_ngcontent-%COMP%]{display:flex;gap:14px;align-items:center;justify-content:flex-end;flex-wrap:wrap;margin-top:20px}mat-icon[_ngcontent-%COMP%]{flex:none;font-size:20px;width:20px;height:20px}.eyebrow[_ngcontent-%COMP%]{font:500 13px/20px var(--ngx-font-mono, monospace);text-transform:uppercase;color:var(--link);margin:0}.unavailable[_ngcontent-%COMP%]{margin:0;display:flex;gap:14px;align-items:center;min-height:68px;padding:16px 20px;background:var(--ngx-color-surface-low, #eef1f8);color:var(--muted);border:var(--edge);border-radius:var(--radius);font-size:15px}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:3px}", ".fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:16px 22px}.field[_ngcontent-%COMP%]{display:grid;gap:2px;min-width:0;color:var(--muted);font-size:13px;font-weight:600;border:var(--field-edge);border-radius:var(--radius);padding:7px 13px;min-height:62px}.field[_ngcontent-%COMP%]:focus-within{outline:2px solid var(--link);outline-offset:2px}.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{width:100%;min-width:0;outline:none;padding:0;border:none;font:400 16px/1.45 var(--ngx-font-body, system-ui, sans-serif);background:var(--surface);color:var(--ink)}textarea[_ngcontent-%COMP%]{resize:vertical}.error[_ngcontent-%COMP%]{color:var(--ngx-color-error, #ad2539);margin:8px 0 0;font-size:14px}", "[_nghost-%COMP%]{container-type:inline-size}.card[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:28px}form[_ngcontent-%COMP%]{display:grid;gap:16px}.alignments[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px}.alignments[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:var(--edge);color:var(--ink);flex:1}.alignments[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%]{background:var(--tint);border-color:var(--link);color:var(--on-tint)}.actions[_ngcontent-%COMP%]{margin-top:8px}.preview[_ngcontent-%COMP%]{background:var(--tint);color:var(--on-tint);border-radius:var(--radius);padding:14px;display:flex;align-items:center;justify-content:center;min-height:140px}.flex-start[_ngcontent-%COMP%]{justify-content:flex-start}.flex-end[_ngcontent-%COMP%]{justify-content:flex-end}img[_ngcontent-%COMP%]{max-width:100%;max-height:230px;object-fit:contain}.stretch[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%}@container (max-width:670px){.card[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr);gap:14px}}"]
    });
  }
  return ImageConfigComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let NgxEditorJs2ImageClientComponent = /*#__PURE__*/(() => {
  class NgxEditorJs2ImageClientComponent {
    value = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "value"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "savedAction"
    }] : []));
    image = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => {
      const value = this.value();
      if (!value) return undefined;
      try {
        const image = JSON.parse(value);
        if (image && typeof image === 'object' && 'url' in image && typeof image.url === 'string' && image.url && 'title' in image && typeof image.title === 'string') {
          return {
            url: image.url,
            title: image.title
          };
        }
      } catch (error) {
        console.warn('Could not parse saved image data', error);
      }
      return undefined;
    }, ...(ngDevMode ? [{
      debugName: "image"
    }] : []));
    failed = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.linkedSignal)({
      ...(ngDevMode ? {
        debugName: "failed"
      } : {}),
      source: () => this.image()?.url,
      computation: () => false
    });
    static ɵfac = function NgxEditorJs2ImageClientComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2ImageClientComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: NgxEditorJs2ImageClientComponent,
      selectors: [["ngx-editor-js2-image-client"]],
      inputs: {
        value: [1, "value"],
        savedAction: [1, "savedAction"]
      },
      decls: 2,
      vars: 1,
      consts: [["role", "status", 1, "unavailable"], [1, "picture", 3, "class"], [1, "picture"], [3, "error", "src", "alt", "title"]],
      template: function NgxEditorJs2ImageClientComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](0, NgxEditorJs2ImageClientComponent_Conditional_0_Template, 2, 1)(1, NgxEditorJs2ImageClientComponent_Conditional_1_Template, 4, 0, "p", 0);
        }
        if (rf & 2) {
          let tmp_0_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"]((tmp_0_0 = ctx.image()) ? 0 : 1, tmp_0_0);
        }
      },
      dependencies: [_angular_material_icon__WEBPACK_IMPORTED_MODULE_4__.MatIcon],
      styles: [_c0, "div[_ngcontent-%COMP%]{display:flex;align-items:center;min-width:0;border-radius:var(--radius);padding:22px}.picture[_ngcontent-%COMP%]{background:var(--tint);min-height:180px}.diagram[_ngcontent-%COMP%]{background:var(--surface);border:var(--edge)}.center[_ngcontent-%COMP%]{justify-content:center}.flex-end[_ngcontent-%COMP%]{justify-content:flex-end}img[_ngcontent-%COMP%]{max-width:100%;min-width:0;height:auto;object-fit:contain}.stretch[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%}"],
      changeDetection: 0
    });
  }
  return NgxEditorJs2ImageClientComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let NgxEditorJs2ImageComponent = /*#__PURE__*/(() => {
  class NgxEditorJs2ImageComponent {
    sortIndex = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(0, ...(ngDevMode ? [{
      debugName: "sortIndex"
    }] : []));
    componentInstanceName = 'NgxEditorJs2ImageComponent';
    autofocus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(true, ...(ngDevMode ? [{
      debugName: "autofocus"
    }] : []));
    formGroup = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "formGroup"
    }] : []));
    formControlName = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "formControlName"
    }] : []));
    blockOptionActions = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)([{
      action: 'flex-start',
      icon: 'format_align_left'
    }, {
      action: 'center',
      icon: 'format_align_center'
    }, {
      action: 'flex-end',
      icon: 'format_align_right'
    }, {
      action: 'stretch',
      icon: 'format_align_justify'
    }], ...(ngDevMode ? [{
      debugName: "blockOptionActions"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)('center', ...(ngDevMode ? [{
      debugName: "savedAction"
    }] : []));
    actionCallbackBind = this.actionCallback.bind(this);
    actionCallback(action, updateFormValue = true) {
      this.savedAction.set(action);
      if (updateFormValue && !this.editing()) this.formGroup().updateValueAndValidity();
    }
    value = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)({
      url: '',
      title: ''
    }, ...(ngDevMode ? [{
      debugName: "value"
    }] : []));
    editing = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "editing"
    }] : []));
    originalAlignment = 'center';
    ngOnInit() {
      try {
        const data = JSON.parse(this.formGroup().get(this.formControlName())?.value || '{}');
        if (typeof data?.url === 'string') this.value.set({
          url: data.url,
          title: typeof data.title === 'string' ? data.title : ''
        });
      } catch {
        /* Invalid images can be repaired in the form. */
      }
      if (!this.value().url) this.edit();
    }
    edit() {
      this.originalAlignment = this.savedAction();
      this.editing.set(true);
    }
    cancel() {
      this.savedAction.set(this.originalAlignment);
      this.editing.set(false);
    }
    save(value) {
      this.value.set(value);
      this.formGroup().get(this.formControlName())?.setValue(JSON.stringify(value));
      this.editing.set(false);
    }
    static ɵfac = function NgxEditorJs2ImageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2ImageComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: NgxEditorJs2ImageComponent,
      selectors: [["ngx-editor-js2-image"]],
      hostAttrs: [1, "cdk-drag-animating", "no-toolbar-inline"],
      inputs: {
        sortIndex: [1, "sortIndex"],
        autofocus: [1, "autofocus"],
        formGroup: [1, "formGroup"],
        formControlName: [1, "formControlName"],
        blockOptionActions: [1, "blockOptionActions"]
      },
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵHostDirectivesFeature"]([_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_0__.CdkDrag])],
      decls: 3,
      vars: 5,
      consts: [["toolbarFab", "", 3, "actionCallback", "blockOptionActions", "formControlName", "componentContextPositionIndex"], [3, "value", "alignment"], [3, "alignmentChange", "cancel", "imageValue", "value", "alignment"], [3, "value", "savedAction"], [1, "actions"], ["type", "button", 1, "secondary", 3, "click"]],
      template: function NgxEditorJs2ImageComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainer"](0, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](1, NgxEditorJs2ImageComponent_Conditional_1_Template, 1, 2, "image-config", 1)(2, NgxEditorJs2ImageComponent_Conditional_2_Template, 4, 2);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("actionCallback", ctx.actionCallbackBind)("blockOptionActions", ctx.blockOptionActions())("formControlName", ctx.formControlName())("componentContextPositionIndex", ctx.sortIndex());
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.editing() ? 1 : 2);
        }
      },
      dependencies: [_tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_2__.ToolbarFabDirective, ImageConfigComponent, NgxEditorJs2ImageClientComponent],
      styles: [_c0]
    });
  }
  return NgxEditorJs2ImageComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();

/*
 * Public API Surface of ngx-editor-js2-image
 */

/**
 * Generated bundle index. Do not edit.
 */



/***/ }

}])
//# sourceMappingURL=7887.js.map