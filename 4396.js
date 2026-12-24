(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[4396],{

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
//# sourceMappingURL=4396.js.map