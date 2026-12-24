/// <reference types="jasmine" />

import { Component, type Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { syntaxTree } from '@codemirror/language';
import { EditorView } from '@codemirror/view';
import mermaidImport, { type Mermaid } from 'mermaid';
import { NgxEditorJs2BlockquotesClientComponent } from '../../../../ngx-editor-js2-blockquotes/src/public-api';
import { CodemirrorEditorComponent } from '../../../../ngx-editor-js2-codemirror/src/lib/codemirror-editor.component';
import { NgxEditorJs2CodemirrorClientComponent } from '../../../../ngx-editor-js2-codemirror/src/public-api';
import { NgxEditorJs2ImageClientComponent } from '../../../../ngx-editor-js2-image/src/public-api';
import { NgxEditorJs2MermaidjsClientComponent } from '../../../../ngx-editor-js2-mermaidjs/src/public-api';
import {
  NGX_EDITOR_JS2_MFE_CLIENT_RESOLVER,
  NgxEditorJs2MfeLoaderClientComponent,
} from '../../../../ngx-editor-js2-mfe-loader/src/public-api';
import { NgxEditorJs2PanelClientComponent } from '../../../../ngx-editor-js2-panel/src/public-api';
import { NgxEditorJs2PopQuizClientComponent } from '../../../../ngx-editor-js2-pop-quiz/src/public-api';

@Component({ template: '<button type="button">Trusted widget</button>' })
class TrustedWidget {}

describe('standalone client blocks', () => {
  function create<T>(type: Type<T>, value: string, savedAction?: string) {
    const fixture = TestBed.createComponent(type);
    fixture.componentRef.setInput('value', value);
    fixture.componentRef.setInput('savedAction', savedAction);
    fixture.detectChanges();
    return fixture;
  }

  it('renders sanitized blockquotes, preserves links, and updates saved styles without editing', () => {
    const fixture = create(NgxEditorJs2BlockquotesClientComponent,
      '<a href="/about" onclick="return false">About</a>', 'medium');
    const host: HTMLElement = fixture.nativeElement;
    const link = host.querySelector('blockquote.medium a');
    expect(link?.getAttribute('href')).toBe('/about');
    expect(link?.hasAttribute('onclick')).toBeFalse();
    expect(host.querySelector('[contenteditable],button,[draggable]')).toBeNull();
    fixture.componentRef.setInput('savedAction', 'display-small');
    fixture.componentRef.setInput('value', '<strong>Updated</strong>');
    fixture.detectChanges();
    expect(host.querySelector('blockquote.display-small strong')?.textContent).toBe('Updated');
  });

  it('renders panel variants with rich text and falls back for unknown variants', () => {
    const fixture = create(NgxEditorJs2PanelClientComponent, '<strong>Back up first</strong>', 'warning');
    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelector('p.warning strong')?.textContent).toBe('Back up first');
    fixture.componentRef.setInput('savedAction', 'unknown');
    fixture.detectChanges();
    expect(host.querySelector('strong.info mat-icon')?.textContent?.trim()).toBe('info');
  });

  it('renders aligned images, reports malformed values and recovers from load errors', () => {
    spyOn(console, 'warn');
    const fixture = create(NgxEditorJs2ImageClientComponent, '{');
    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelector('[role=status]')?.textContent).toContain('unavailable');
    fixture.componentRef.setInput('value', '{"url":"/first.png","title":"First"}');
    fixture.componentRef.setInput('savedAction', 'stretch');
    fixture.detectChanges();
    const image = host.querySelector('.stretch img');
    expect(image?.getAttribute('alt')).toBe('First');
    image?.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(host.querySelector('img')).toBeNull();
    fixture.componentRef.setInput('value', '{"url":"/second.png","title":"Second"}');
    fixture.detectChanges();
    expect(host.querySelector('img')?.getAttribute('src')).toBe('/second.png');
    expect(host.querySelector('button,image-config')).toBeNull();
  });

  it('keeps CodeMirror editing in the editor and highlights selectable, non-editable client code', () => {
    const editor = TestBed.createComponent(CodemirrorEditorComponent);
    editor.componentRef.setInput('language', 'html');
    editor.detectChanges();
    const editorView = EditorView.findFromDOM(editor.nativeElement.querySelector('.cm-editor'))!;
    const changes: string[] = [];
    editor.componentInstance.registerOnChange((value) => changes.push(value));
    editorView.dispatch({ changes: { from: 0, insert: '<strong>text</strong>' } });
    expect(changes).toEqual(['<strong>text</strong>']);
    expect(editorView.contentDOM.isContentEditable).toBeTrue();
    expect(syntaxTree(editorView.state).topNode.name).toBe('Document');
    editor.componentRef.setInput('language', 'typescript');
    editor.detectChanges();
    expect(syntaxTree(editorView.state).topNode.name).toBe('Script');

    const savedCode = 'const answer: number = 42;';
    const client = create(NgxEditorJs2CodemirrorClientComponent, savedCode, 'text/typescript');
    const clientView = EditorView.findFromDOM(client.nativeElement.querySelector('.cm-editor'))!;
    expect(clientView.state.readOnly).toBeTrue();
    expect(clientView.contentDOM.isContentEditable).toBeFalse();
    expect(clientView.contentDOM.querySelector('.cm-line span[class]')).not.toBeNull();
    const range = document.createRange();
    range.selectNodeContents(clientView.contentDOM.querySelector('.cm-line')!);
    expect(range.toString()).toBe(savedCode);
    clientView.contentDOM.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true }));
    expect(clientView.state.doc.toString()).toBe(savedCode);
    expect(client.componentInstance.value()).toBe(savedCode);

    client.componentRef.setInput('value', '{"answer":42}');
    client.componentRef.setInput('savedAction', 'json');
    client.detectChanges();
    expect(clientView.state.doc.toString()).toBe('{"answer":42}');
    expect(syntaxTree(clientView.state).topNode.name).toBe('JsonText');

    const windowsCode = 'const one = 1;\r\nconst two = 2;';
    client.componentRef.setInput('value', windowsCode);
    client.componentRef.setInput('savedAction', 'typescript');
    client.detectChanges();
    clientView.dispatch({ selection: { anchor: 0, head: 5 } });
    client.componentRef.setInput('savedAction', 'javascript');
    client.detectChanges();
    expect(clientView.state.selection.main.head).toBe(5);
    expect(client.componentInstance.value()).toBe(windowsCode);
  });

  it('keeps quiz answers local, resets on new inputs, and rejects malformed choices', () => {
    const value = JSON.stringify({
      question: 'Ready?', answer: 'Yes', choices: [{ value: 'No' }, { value: 'Yes' }],
      correctResponse: 'Correct', incorrectResponse: 'Try again',
    });
    const fixture = create(NgxEditorJs2PopQuizClientComponent, value);
    const host: HTMLElement = fixture.nativeElement;
    const buttons = host.querySelectorAll('button');
    buttons[0].click();
    fixture.detectChanges();
    expect(host.querySelector('[role=status]')?.textContent).toContain('Try again');
    buttons[1].click();
    fixture.detectChanges();
    expect(host.querySelector('[role=status]')?.textContent).toContain('Correct');
    expect(fixture.componentInstance.value()).toBe(value);
    fixture.componentRef.setInput('value', value.replace('Ready?', 'Again?'));
    fixture.detectChanges();
    expect(host.querySelector('[aria-pressed=true]')).toBeNull();
    fixture.componentRef.setInput('value', '{"choices":[null]}');
    fixture.detectChanges();
    expect(host.querySelector('[role=status]')?.textContent).toContain('unavailable');
    fixture.componentRef.setInput('value', value.replace('"answer":"Yes"', '"answer":"Maybe"'));
    fixture.detectChanges();
    expect(host.querySelector('button')).toBeNull();
    expect(host.querySelector('[role=status]')?.textContent).toContain('unavailable');
  });

  it('does not initialize Mermaid globally, uses distinct IDs, and ignores late results', async () => {
    const mermaid = (mermaidImport as Mermaid & { default?: Mermaid }).default ?? mermaidImport;
    const initialize = spyOn(mermaid, 'initialize');
    const siteConfig = mermaid.mermaidAPI.getSiteConfig();
    spyOn(console, 'warn');
    let completeFirst!: (value: Awaited<ReturnType<Mermaid['render']>>) => void;
    const render = spyOn(mermaid, 'render').and.callFake((_, source) => {
      if (source === 'first') return new Promise((resolve) => { completeFirst = resolve; });
      if (source === 'invalid') return Promise.reject(new Error('Invalid diagram'));
      return Promise.resolve({ diagramType: 'flowchart', svg: `<svg><title>${source}</title></svg>` });
    });
    const first = create(NgxEditorJs2MermaidjsClientComponent, 'first', 'center');
    const second = create(NgxEditorJs2MermaidjsClientComponent, 'second', 'stretch');
    first.componentRef.setInput('value', 'updated');
    first.detectChanges();
    completeFirst({ diagramType: 'flowchart', svg: '<svg><title>stale</title></svg>' });
    await first.whenStable();
    expect(initialize).not.toHaveBeenCalled();
    expect(mermaid.mermaidAPI.getSiteConfig()).toEqual(siteConfig);
    expect(new Set(render.calls.allArgs().map(([id]) => id)).size).toBe(3);
    const firstHost: HTMLElement = first.nativeElement;
    const secondHost: HTMLElement = second.nativeElement;
    expect(decodeURIComponent(firstHost.querySelector('.center img')?.getAttribute('src') ?? '')).toContain('updated');
    expect(decodeURIComponent(secondHost.querySelector('.stretch img')?.getAttribute('src') ?? '')).toContain('second');
    expect(firstHost.querySelector('svg')).toBeNull();
    first.componentRef.setInput('value', 'invalid');
    first.detectChanges();
    await first.whenStable();
    expect(firstHost.querySelector('[role=status]')?.textContent).toContain('unavailable');
  });

  const remote = '{"url":"https://example.invalid/remoteEntry.js","remoteName":"Widget","exposedModule":"Widget"}';

  it('does not mount an MFE without host opt-in', () => {
    const fixture = create(NgxEditorJs2MfeLoaderClientComponent, remote);
    expect(fixture.nativeElement.textContent).toContain('Embedded component unavailable');
    expect(fixture.nativeElement.querySelector('button')).toBeNull();
  });

  it('mounts only a host-approved embedded component and removes it on malformed updates', async () => {
    const resolve = jasmine.createSpy('resolve').and.returnValue(TrustedWidget);
    TestBed.configureTestingModule({
      providers: [{ provide: NGX_EDITOR_JS2_MFE_CLIENT_RESOLVER, useValue: resolve }],
    });
    const fixture = create(NgxEditorJs2MfeLoaderClientComponent, remote);
    await Promise.resolve();
    fixture.detectChanges();
    expect(resolve).toHaveBeenCalledOnceWith(JSON.parse(remote));
    expect(fixture.nativeElement.querySelector('button')?.textContent).toContain('Trusted widget');
    fixture.componentRef.setInput('value', '{"url":"https://example.invalid"}');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('unavailable');
    expect(resolve).toHaveBeenCalledTimes(1);

    let approve!: (widget: Type<unknown>) => void;
    resolve.and.returnValue(new Promise<Type<unknown>>((complete) => { approve = complete; }));
    fixture.componentRef.setInput('value', remote);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button')).toBeNull();
    expect(resolve).toHaveBeenCalledTimes(2);
    approve(TrustedWidget);
    await Promise.resolve();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button')?.textContent).toContain('Trusted widget');
  });
});
