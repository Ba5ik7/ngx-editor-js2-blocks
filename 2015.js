(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[2015],{

/***/ 2015
/*!*********************************************************************************!*\
  !*** ./dist/ngx-editor-js2-pop-quiz/fesm2022/tmdjr-ngx-editor-js2-pop-quiz.mjs ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NgxEditorJs2PopQuizClientComponent: () => (/* binding */ NgxEditorJs2PopQuizClientComponent),
/* harmony export */   NgxEditorJs2PopQuizComponent: () => (/* binding */ NgxEditorJs2PopQuizComponent)
/* harmony export */ });
/* harmony import */ var _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/cdk/drag-drop */ 8778);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 51356);
/* harmony import */ var _tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tmdjr/ngx-editor-js2 */ 97023);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 14332);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/icon */ 81836);








function PopQuizConfigComponent_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "check");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function PopQuizConfigComponent_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const ɵ$index_5_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$index;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ɵ$index_5_r2 + 1, " ");
  }
}
function PopQuizConfigComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PopQuizConfigComponent_For_3_Template_button_click_0_listener() {
      const ɵ$index_5_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.go(ɵ$index_5_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](2, PopQuizConfigComponent_For_3_Conditional_2_Template, 2, 0, "mat-icon")(3, PopQuizConfigComponent_For_3_Conditional_3_Template, 1, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const label_r4 = ctx.$implicit;
    const ɵ$index_5_r2 = ctx.$index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ɵ$index_5_r2 > ctx_r2.step() && !ctx_r2.canReach(ɵ$index_5_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("aria-current", ɵ$index_5_r2 === ctx_r2.step() ? "step" : null)("aria-label", label_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("done", ɵ$index_5_r2 <= ctx_r2.step());
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ɵ$index_5_r2 < ctx_r2.step() ? 2 : 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](label_r4);
  }
}
function PopQuizConfigComponent_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Question");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "textarea", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function PopQuizConfigComponent_Case_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 13)(1, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "textarea", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "button", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PopQuizConfigComponent_Case_7_For_2_Template_button_click_4_listener() {
      const ɵ$index_32_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r6).$index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.choices.removeAt(ɵ$index_32_r7));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, "close");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ɵ$index_32_r7 = ctx.$index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Option ", ɵ$index_32_r7 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formControlName", ɵ$index_32_r7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r2.choices.length <= 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("aria-label", "Remove option " + (ɵ$index_32_r7 + 1));
  }
}
function PopQuizConfigComponent_Case_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Each choice must be different.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function PopQuizConfigComponent_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](1, PopQuizConfigComponent_Case_7_For_2_Template, 7, 4, "div", 13, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PopQuizConfigComponent_Case_7_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.add());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "add");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, "Add a choice ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](7, PopQuizConfigComponent_Case_7_Conditional_7_Template, 2, 0, "p", 15);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](ctx_r2.choices.controls);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx_r2.duplicates() ? 7 : -1);
  }
}
function PopQuizConfigComponent_Case_8_For_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "option", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const choice_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", choice_r8.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](choice_r8.value);
  }
}
function PopQuizConfigComponent_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Correct answer ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "select", 17)(3, "option", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Select an answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](5, PopQuizConfigComponent_Case_8_For_6_Template, 2, 2, "option", 19, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](ctx_r2.choices.controls);
  }
}
function PopQuizConfigComponent_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Correct response");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "textarea", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Incorrect response");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](5, "textarea", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function PopQuizConfigComponent_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "code");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "check");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.form.controls.question.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("", ctx_r2.form.controls.answer.value, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("", ctx_r2.choices.length, " choices \xB7 1 correct answer \xB7 Both responses configured");
  }
}
function PopQuizConfigComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Quiz saved");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function PopQuizConfigComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PopQuizConfigComponent_Conditional_13_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.go(ctx_r2.step() - 1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Back");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
const _c0 = "[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;font:400 16px/1.5 var(--ngx-font-body, system-ui, sans-serif);color:var(--ngx-color-text, #152340);--edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--field-edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);--radius: var(--ngx-radius, 10px);--surface: var(--ngx-color-surface, #fff);--ink: var(--ngx-color-text, #152340);--link: var(--ngx-color-secondary, #2148bd);--muted: var(--ngx-color-muted, #45546b);--tint: var(--ngx-color-tint, #e4ebfc);--mint: var(--ngx-color-mint, #dcece6);--deep: var(--ngx-color-deep, #142342);--on-tint: var(--ink)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%], [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]{--on-tint: var(--deep)}*[_ngcontent-%COMP%]{box-sizing:border-box}.card[_ngcontent-%COMP%]{background:var(--surface);border:var(--edge);border-radius:var(--radius);padding:clamp(14px,3%,24px)}button[_ngcontent-%COMP%]{cursor:pointer;border:0;color:var(--link);background:transparent;font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);display:inline-flex;gap:8px;align-items:center;justify-content:center;min-height:40px;border-radius:var(--radius);padding:6px 12px}button[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:default}button[_ngcontent-%COMP%]:enabled:hover{background:var(--tint);color:var(--on-tint)}.primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%]{min-width:min(112px,45%);padding-inline:20px;border:var(--field-edge)}.primary[_ngcontent-%COMP%]{color:var(--ngx-color-on-action, #fff);background:var(--ngx-color-action, #2249ca);border:var(--ngx-action-border, 1px solid transparent);box-shadow:var(--ngx-depth, none)}.primary[_ngcontent-%COMP%]:enabled:hover{background:var(--ngx-color-action-hover, #163596);color:var(--ngx-color-on-action, #fff)}.actions[_ngcontent-%COMP%]{display:flex;gap:14px;align-items:center;justify-content:flex-end;flex-wrap:wrap;margin-top:20px}mat-icon[_ngcontent-%COMP%]{flex:none;font-size:20px;width:20px;height:20px}.eyebrow[_ngcontent-%COMP%]{font:500 13px/20px var(--ngx-font-mono, monospace);text-transform:uppercase;color:var(--link);margin:0}.unavailable[_ngcontent-%COMP%]{margin:0;display:flex;gap:14px;align-items:center;min-height:68px;padding:16px 20px;background:var(--ngx-color-surface-low, #eef1f8);color:var(--muted);border:var(--edge);border-radius:var(--radius);font-size:15px}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:3px}";
function NgxEditorJs2PopQuizClientComponent_Conditional_0_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function NgxEditorJs2PopQuizClientComponent_Conditional_0_For_8_Template_button_click_0_listener() {
      const $index_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.selected.set($index_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const choice_r4 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("aria-pressed", ctx_r2.selected() === $index_r2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.selected() === $index_r2 ? "radio_button_checked" : "radio_button_unchecked");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](choice_r4.value);
  }
}
function NgxEditorJs2PopQuizClientComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p", 7)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("correct", ctx_r2.correct());
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.correct() ? "check" : "info");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("", ctx_r2.feedback() || (ctx_r2.correct() ? "Correct." : "Try again."), " ");
  }
}
function NgxEditorJs2PopQuizClientComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "section", 0)(1, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Quick check");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "fieldset")(4, "legend");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](7, NgxEditorJs2PopQuizClientComponent_Conditional_0_For_8_Template, 5, 3, "button", 4, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterTrackByIndex"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](9, NgxEditorJs2PopQuizClientComponent_Conditional_0_Conditional_9_Template, 4, 4, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const quiz_r5 = ctx;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassMap"](ctx_r2.savedAction() || "display-large");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](quiz_r5.question);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](quiz_r5.choices);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx_r2.selected() !== undefined ? 9 : -1);
  }
}
function NgxEditorJs2PopQuizClientComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p", 1)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "info");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Quiz unavailable.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function isQuizConfig(quiz) {
  const isChoice = choice => !!choice && typeof choice === 'object' && 'value' in choice && typeof choice.value === 'string' && !!choice.value;
  return !!quiz && typeof quiz === 'object' && 'question' in quiz && typeof quiz.question === 'string' && !!quiz.question && 'answer' in quiz && typeof quiz.answer === 'string' && !!quiz.answer && 'correctResponse' in quiz && typeof quiz.correctResponse === 'string' && 'incorrectResponse' in quiz && typeof quiz.incorrectResponse === 'string' && 'choices' in quiz && Array.isArray(quiz.choices) && quiz.choices.length >= 2 && quiz.choices.every(isChoice) && quiz.choices.some(choice => choice.value === quiz.answer);
}
let PopQuizConfigComponent = /*#__PURE__*/(() => {
  class PopQuizConfigComponent {
    value = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "value"
    }] : []));
    save = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.output)();
    steps = ['Question', 'Choices', 'Answer', 'Responses', 'Results'];
    step = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(0, ...(ngDevMode ? [{
      debugName: "step"
    }] : []));
    saved = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "saved"
    }] : []));
    fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.NonNullableFormBuilder);
    required = [_angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.pattern(/\S/)];
    choices = this.fb.array([]);
    form = this.fb.group({
      question: ['', this.required],
      choices: this.choices,
      answer: ['', this.required],
      correctResponse: ['', this.required],
      incorrectResponse: ['', this.required]
    });
    ngOnInit() {
      try {
        const quiz = JSON.parse(this.value() || 'null');
        if (isQuizConfig(quiz)) {
          const {
            choices,
            ...fields
          } = quiz;
          this.form.patchValue(fields);
          for (const choice of choices) this.add(choice.value);
          this.step.set([0, 1, 2, 3].find(i => !this.valid(i)) ?? 4);
          return;
        }
      } catch {
        /* Keep malformed data intact until the author saves a replacement. */
      }
      this.add();
      this.add();
    }
    add(value = '') {
      this.choices.push(this.fb.control(value, this.required));
    }
    duplicates() {
      const values = this.choices.value.map(v => v.trim()).filter(Boolean);
      return values.length !== new Set(values).size;
    }
    valid(i) {
      const fields = this.form.controls;
      switch (i) {
        case 0:
          return fields.question.valid;
        case 1:
          return this.choices.length >= 2 && this.choices.valid && !this.duplicates();
        case 2:
          return fields.answer.valid && this.choices.value.includes(fields.answer.value);
        case 3:
          return fields.correctResponse.valid && fields.incorrectResponse.valid;
        default:
          return true;
      }
    }
    canReach(step) {
      return this.steps.every((_, i) => i >= step || this.valid(i));
    }
    go(step) {
      if (!this.canReach(step)) return;
      if (step === 2 && !this.valid(2)) this.form.controls.answer.reset();
      this.step.set(step);
      this.saved.set(false);
    }
    next() {
      if (this.step() < 4) {
        this.go(this.step() + 1);
        return;
      }
      if (!this.canReach(4)) return;
      const {
        choices,
        ...fields
      } = this.form.getRawValue();
      const quiz = {
        ...fields,
        choices: choices.map(value => ({
          value
        }))
      };
      this.save.emit(JSON.stringify(quiz));
      this.saved.set(true);
    }
    static ɵfac = function PopQuizConfigComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || PopQuizConfigComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: PopQuizConfigComponent,
      selectors: [["pop-quiz-config"]],
      inputs: {
        value: [1, "value"]
      },
      outputs: {
        save: "save"
      },
      decls: 16,
      vars: 6,
      consts: [[1, "card"], ["aria-label", "Quiz setup"], ["type", "button", 3, "disabled"], [3, "ngSubmit", "formGroup"], [1, "body"], [1, "field"], [1, "actions"], ["role", "status"], ["type", "button", 1, "secondary"], ["type", "submit", 1, "primary", 3, "disabled"], ["type", "button", 3, "click", "disabled"], ["rows", "1", "formControlName", "question"], ["formArrayName", "choices", 1, "fields"], [1, "option"], ["type", "button", 1, "add", 3, "click"], ["role", "alert", 1, "error"], ["rows", "1", 3, "formControlName"], ["formControlName", "answer"], ["value", "", "disabled", ""], [3, "value"], ["rows", "1", "formControlName", "correctResponse"], ["rows", "1", "formControlName", "incorrectResponse"], ["type", "button", 1, "secondary", 3, "click"]],
      template: function PopQuizConfigComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "section", 0)(1, "nav", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](2, PopQuizConfigComponent_For_3_Template, 6, 7, "button", 2, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterTrackByIdentity"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "form", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngSubmit", function PopQuizConfigComponent_Template_form_ngSubmit_4_listener() {
            return ctx.next();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](6, PopQuizConfigComponent_Case_6_Template, 3, 0, "label", 5)(7, PopQuizConfigComponent_Case_7_Template, 8, 1)(8, PopQuizConfigComponent_Case_8_Template, 7, 0, "label", 5)(9, PopQuizConfigComponent_Case_9_Template, 6, 0)(10, PopQuizConfigComponent_Case_10_Template, 8, 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](12, PopQuizConfigComponent_Conditional_12_Template, 2, 0, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](13, PopQuizConfigComponent_Conditional_13_Template, 2, 0, "button", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "button", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          let tmp_2_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](ctx.steps);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"]((tmp_2_0 = ctx.step()) === 0 ? 6 : tmp_2_0 === 1 ? 7 : tmp_2_0 === 2 ? 8 : tmp_2_0 === 3 ? 9 : tmp_2_0 === 4 ? 10 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.saved() ? 12 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.step() > 0 ? 13 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx.canReach(ctx.step() + 1));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx.step() === 4 ? "Save" : "Next", " ");
        }
      },
      dependencies: [_angular_forms__WEBPACK_IMPORTED_MODULE_3__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormArrayName, _angular_material_icon__WEBPACK_IMPORTED_MODULE_4__.MatIcon],
      styles: ["[_nghost-%COMP%]{display:block;min-width:0;overflow-wrap:anywhere;font:400 16px/1.5 var(--ngx-font-body, system-ui, sans-serif);color:var(--ngx-color-text, #152340);--edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-border, #dadddc);--field-edge: var(--ngx-rule-width, 1px) solid var(--ngx-color-outline, #67728a);--radius: var(--ngx-radius, 10px);--surface: var(--ngx-color-surface, #fff);--ink: var(--ngx-color-text, #152340);--link: var(--ngx-color-secondary, #2148bd);--muted: var(--ngx-color-muted, #45546b);--tint: var(--ngx-color-tint, #e4ebfc);--mint: var(--ngx-color-mint, #dcece6);--deep: var(--ngx-color-deep, #142342);--on-tint: var(--ink)}[data-ngx-theme=\"rewind-dark\"][_nghost-%COMP%], [data-ngx-theme=\"rewind-dark\"]   [_nghost-%COMP%]{--on-tint: var(--deep)}*[_ngcontent-%COMP%]{box-sizing:border-box}.card[_ngcontent-%COMP%]{background:var(--surface);border:var(--edge);border-radius:var(--radius);padding:clamp(14px,3%,24px)}button[_ngcontent-%COMP%]{cursor:pointer;border:0;color:var(--link);background:transparent;font:600 15px/1.35 var(--ngx-font-body, system-ui, sans-serif);display:inline-flex;gap:8px;align-items:center;justify-content:center;min-height:40px;border-radius:var(--radius);padding:6px 12px}button[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:default}button[_ngcontent-%COMP%]:enabled:hover{background:var(--tint);color:var(--on-tint)}.primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%]{min-width:min(112px,45%);padding-inline:20px;border:var(--field-edge)}.primary[_ngcontent-%COMP%]{color:var(--ngx-color-on-action, #fff);background:var(--ngx-color-action, #2249ca);border:var(--ngx-action-border, 1px solid transparent);box-shadow:var(--ngx-depth, none)}.primary[_ngcontent-%COMP%]:enabled:hover{background:var(--ngx-color-action-hover, #163596);color:var(--ngx-color-on-action, #fff)}.actions[_ngcontent-%COMP%]{display:flex;gap:14px;align-items:center;justify-content:flex-end;flex-wrap:wrap;margin-top:20px}mat-icon[_ngcontent-%COMP%]{flex:none;font-size:20px;width:20px;height:20px}.eyebrow[_ngcontent-%COMP%]{font:500 13px/20px var(--ngx-font-mono, monospace);text-transform:uppercase;color:var(--link);margin:0}.unavailable[_ngcontent-%COMP%]{margin:0;display:flex;gap:14px;align-items:center;min-height:68px;padding:16px 20px;background:var(--ngx-color-surface-low, #eef1f8);color:var(--muted);border:var(--edge);border-radius:var(--radius);font-size:15px}[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--link);outline-offset:3px}", ".fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:16px 22px}.field[_ngcontent-%COMP%]{display:grid;gap:2px;min-width:0;color:var(--muted);font-size:13px;font-weight:600;border:var(--field-edge);border-radius:var(--radius);padding:7px 13px;min-height:62px}.field[_ngcontent-%COMP%]:focus-within{outline:2px solid var(--link);outline-offset:2px}.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{width:100%;min-width:0;outline:none;padding:0;border:none;font:400 16px/1.45 var(--ngx-font-body, system-ui, sans-serif);background:var(--surface);color:var(--ink)}textarea[_ngcontent-%COMP%]{resize:vertical}.error[_ngcontent-%COMP%]{color:var(--ngx-color-error, #ad2539);margin:8px 0 0;font-size:14px}", "[_nghost-%COMP%]{container-type:inline-size}.card[_ngcontent-%COMP%]{padding:0}nav[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:14px;gap:4px;border-bottom:var(--edge)}nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-width:0;color:var(--muted);justify-content:flex-start;padding-inline:5px}nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{opacity:1}nav[_ngcontent-%COMP%]   button[aria-current][_ngcontent-%COMP%]{color:var(--link)}nav[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:grid;place-items:center;flex:none;width:30px;height:30px;font:500 14px var(--ngx-font-mono, monospace);border-radius:50%;border:var(--field-edge);background:var(--ngx-color-canvas, #f9f7f0);color:var(--ink)}.done[_ngcontent-%COMP%]{background:var(--ngx-color-action, #2249ca);color:var(--ngx-color-on-action, #fff);border:none}b[_ngcontent-%COMP%]{font-weight:600}form[_ngcontent-%COMP%]{padding:20px}.body[_ngcontent-%COMP%]{display:grid;align-content:center;gap:14px;min-height:145px;grid-template-columns:minmax(0,1fr)}.option[_ngcontent-%COMP%]{position:relative}.option[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{padding-right:44px}.option[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{position:absolute;right:3px;top:10px;color:var(--muted)}.add[_ngcontent-%COMP%]{justify-self:start;padding-inline:0}strong[_ngcontent-%COMP%]{font-size:20px}code[_ngcontent-%COMP%]{color:var(--link);font:500 15px/1.5 var(--ngx-font-mono, monospace)}code[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--ngx-color-success, #08664c);vertical-align:middle}.body[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{color:var(--muted)}.actions[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-right:auto}@container (max-width:670px){nav[_ngcontent-%COMP%]{padding:8px}nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex-direction:column;font-size:12px}form[_ngcontent-%COMP%]{padding:14px}}@container (max-width:420px){nav[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:none}nav[_ngcontent-%COMP%]   button[aria-current][_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{outline:2px solid var(--link);outline-offset:3px}}"]
    });
  }
  return PopQuizConfigComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let NgxEditorJs2PopQuizComponent = /*#__PURE__*/(() => {
  class NgxEditorJs2PopQuizComponent {
    sortIndex = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(0, ...(ngDevMode ? [{
      debugName: "sortIndex"
    }] : []));
    componentInstanceName = 'NgxEditorJs2PopQuizComponent';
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
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)('display-large', ...(ngDevMode ? [{
      debugName: "savedAction"
    }] : []));
    actionCallbackBind = this.actionCallback.bind(this);
    actionCallback(action, updateFormValue = true) {
      this.savedAction.set(action);
      if (updateFormValue) this.formGroup().updateValueAndValidity();
    }
    static ɵfac = function NgxEditorJs2PopQuizComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2PopQuizComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: NgxEditorJs2PopQuizComponent,
      selectors: [["ngx-editor-js2-pop-quiz"]],
      hostAttrs: [1, "cdk-drag-animating", "no-toolbar-inline"],
      inputs: {
        sortIndex: [1, "sortIndex"],
        autofocus: [1, "autofocus"],
        formGroup: [1, "formGroup"],
        formControlName: [1, "formControlName"],
        blockOptionActions: [1, "blockOptionActions"]
      },
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵHostDirectivesFeature"]([_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_0__.CdkDrag])],
      decls: 2,
      vars: 5,
      consts: [["toolbarFab", "", 3, "actionCallback", "blockOptionActions", "formControlName", "componentContextPositionIndex"], [3, "save", "value"]],
      template: function NgxEditorJs2PopQuizComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainer"](0, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "pop-quiz-config", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("save", function NgxEditorJs2PopQuizComponent_Template_pop_quiz_config_save_1_listener($event) {
            let tmp_0_0;
            return (tmp_0_0 = ctx.formGroup().get(ctx.formControlName())) == null ? null : tmp_0_0.setValue($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          let tmp_4_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("actionCallback", ctx.actionCallbackBind)("blockOptionActions", ctx.blockOptionActions())("formControlName", ctx.formControlName())("componentContextPositionIndex", ctx.sortIndex());
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", (tmp_4_0 = ctx.formGroup().get(ctx.formControlName())) == null ? null : tmp_4_0.value);
        }
      },
      dependencies: [_tmdjr_ngx_editor_js2__WEBPACK_IMPORTED_MODULE_2__.ToolbarFabDirective, PopQuizConfigComponent],
      styles: [_c0]
    });
  }
  return NgxEditorJs2PopQuizComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();
let NgxEditorJs2PopQuizClientComponent = /*#__PURE__*/(() => {
  class NgxEditorJs2PopQuizClientComponent {
    value = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "value"
    }] : []));
    savedAction = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "savedAction"
    }] : []));
    quiz = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => {
      if (!this.value()) return undefined;
      try {
        const quiz = JSON.parse(this.value());
        if (isQuizConfig(quiz)) return quiz;
      } catch (error) {
        console.warn('Could not parse saved quiz data', error);
      }
      return undefined;
    }, ...(ngDevMode ? [{
      debugName: "quiz"
    }] : []));
    selected = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.linkedSignal)({
      ...(ngDevMode ? {
        debugName: "selected"
      } : {}),
      source: this.quiz,
      computation: () => undefined
    });
    correct = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => {
      const quiz = this.quiz(),
        index = this.selected();
      return quiz && index !== undefined && quiz.choices[index].value === quiz.answer;
    }, ...(ngDevMode ? [{
      debugName: "correct"
    }] : []));
    feedback = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => {
      const quiz = this.quiz();
      const selection = this.selected();
      if (!quiz || selection === undefined) return '';
      return quiz.choices[selection].value === quiz.answer ? quiz.correctResponse : quiz.incorrectResponse;
    }, ...(ngDevMode ? [{
      debugName: "feedback"
    }] : []));
    static ɵfac = function NgxEditorJs2PopQuizClientComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NgxEditorJs2PopQuizClientComponent)();
    };
    static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: NgxEditorJs2PopQuizClientComponent,
      selectors: [["ngx-editor-js2-pop-quiz-client"]],
      inputs: {
        value: [1, "value"],
        savedAction: [1, "savedAction"]
      },
      decls: 2,
      vars: 1,
      consts: [[1, "card"], ["role", "status", 1, "unavailable"], [1, "eyebrow"], [1, "choices"], ["type", "button"], ["role", "status", 1, "feedback", 3, "correct"], ["type", "button", 3, "click"], ["role", "status", 1, "feedback"]],
      template: function NgxEditorJs2PopQuizClientComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditionalCreate"](0, NgxEditorJs2PopQuizClientComponent_Conditional_0_Template, 10, 4, "section", 0)(1, NgxEditorJs2PopQuizClientComponent_Conditional_1_Template, 4, 0, "p", 1);
        }
        if (rf & 2) {
          let tmp_0_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"]((tmp_0_0 = ctx.quiz()) ? 0 : 1, tmp_0_0);
        }
      },
      dependencies: [_angular_material_icon__WEBPACK_IMPORTED_MODULE_4__.MatIcon],
      styles: [_c0, "fieldset[_ngcontent-%COMP%]{margin:14px 0 0;min-width:0;border:0;padding:0}legend[_ngcontent-%COMP%]{padding:0;font-size:24px;font-weight:600;line-height:1.35;max-width:100%}.medium[_ngcontent-%COMP%]{font-size:18px}.display-small[_ngcontent-%COMP%]{font-size:21px}.choices[_ngcontent-%COMP%]{margin-top:24px;display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}.choices[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{background:var(--ngx-color-canvas, #f9f7f0);min-height:54px;color:var(--ink);text-align:left;justify-content:flex-start;gap:14px;padding:12px 16px;min-width:0;border:var(--field-edge);font:500 15px/1.5 var(--ngx-font-mono, monospace)}button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{min-width:0;white-space:pre-wrap}.choices[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, .choices[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%]{background:var(--tint);border-color:var(--link);color:var(--on-tint)}.feedback[_ngcontent-%COMP%]{margin:20px 0 0;padding:12px 16px;display:flex;align-items:center;gap:14px;font-size:15px;font-weight:600;background:var(--ngx-color-accent, #ffd3a8);color:var(--deep);border-radius:var(--radius)}.correct[_ngcontent-%COMP%]{background:var(--mint);color:var(--on-tint)}"],
      changeDetection: 0
    });
  }
  return NgxEditorJs2PopQuizClientComponent;
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && void 0;
})();

/*
 * Public API Surface of ngx-editor-js2-pop-quiz
 */

/**
 * Generated bundle index. Do not edit.
 */



/***/ }

}])
//# sourceMappingURL=2015.js.map