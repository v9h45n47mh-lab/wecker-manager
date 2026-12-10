/* Wecker 1.16.1 | MIT | HA UI Kit 1.4.1 bundled unchanged */
const WeckerManagerUI=(()=>{
/* HA UI Kit 1.4.1 | MIT | Source priority: Shutter, Light, Essensplaner, Haushalt, Spuelmaschine, Access */
const UI_VERSION = "1.4.1";
const UI_CSS = ":host{--fui-font-body:14px;--fui-icon:21px;--fui-touch:40px;--fui-section-padding:10px;--fui-row-padding:4px}\n/* Shared ShadowRoot styles. Values follow Shutter Manager 1.4.0. */\n:host{display:block;color:var(--primary-text-color,#212121);font-family:var(--ha-font-family-body,Roboto,Arial,sans-serif);font-size:var(--fui-font-body);line-height:1.4}\n*{box-sizing:border-box}\nha-card,.ui-card{display:block;background:var(--ha-card-background,var(--card-background-color,#fff));border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,#e0e0e0));border-radius:var(--ha-card-border-radius,12px);box-shadow:var(--ha-card-box-shadow,none);overflow:hidden}\nh3,h4,p{margin:0}h3{font-size:16px;font-weight:500}small,.hint{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#727272)}\nbutton,input,select,textarea{font:inherit}\nbutton{color:var(--primary-color,#03a9f4);border:0;background:transparent;border-radius:var(--ha-button-border-radius,20px);padding:9px 14px;cursor:pointer;line-height:1.35;font-weight:500}\nbutton:hover{background:color-mix(in srgb,var(--primary-color,#03a9f4) 8%,transparent)}\nbutton:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}\nbutton:disabled{opacity:.45;cursor:default}button:disabled:hover{background:transparent}\nbutton.primary{background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}button.danger{color:var(--error-color,#db4437)}\nbutton>.ui-icon+span{margin-left:6px}\n.ui-icon{width:var(--fui-icon);height:var(--fui-icon);flex-shrink:0;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.ui-icon.filled{fill:currentColor;stroke:none}.chevron{width:20px;height:20px;transform:rotate(-90deg);transition:transform .15s}.chevron.expanded{transform:rotate(0)}\n.card-top{display:flex;align-items:stretch;border-bottom:1px solid var(--divider-color,#e0e0e0);min-height:52px}\nnav{display:flex;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;padding:0 8px}nav::-webkit-scrollbar{display:none}\nnav button{flex-shrink:0;border-radius:0;border-bottom:2px solid transparent;color:var(--secondary-text-color,#727272);padding:16px 14px;white-space:nowrap;font-size:14px}\nnav button.selected{border-bottom-color:var(--primary-color,#03a9f4);color:var(--primary-color,#03a9f4)}\n.icon-tab{display:grid;place-items:center;width:48px;padding:10px!important}.icon-tab .ui-icon{width:24px;height:24px}\n.settings-button{width:48px;flex-shrink:0;display:grid;place-items:center;padding:12px;border-radius:0;color:var(--secondary-text-color,#727272)}\n.settings-button.selected{color:var(--primary-color,#03a9f4);background:color-mix(in srgb,var(--primary-color,#03a9f4) 8%,transparent)}.settings-button svg{width:24px;height:24px}\nmain{padding:8px 16px 16px}.toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.page-actions{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:4px 0}.page-actions button{font-size:13px}\n.program-add{font-size:13px}\n.program-order{display:flex;gap:0}.program-order button{width:30px;height:34px;padding:4px;color:var(--primary-color,#03a9f4);font-size:18px;line-height:1}\n.filter-button{margin-right:auto;border:1px solid var(--divider-color,#e0e0e0);padding:6px 12px;align-self:center}\n.filter-button[aria-pressed=\"true\"]{background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);border-color:var(--primary-color,#03a9f4)}\n.edit-button{display:inline-flex;align-items:center;justify-content:center;min-width:var(--fui-touch);min-height:var(--fui-touch);padding:8px}.edit-button .ui-icon{width:20px;height:20px}\n.settings-group{padding:var(--fui-section-padding) 0;border-bottom:1px solid var(--divider-color,#e0e0e0)}.settings-group:last-child{border-bottom:0}\n.settings-heading-row{display:flex;align-items:center;justify-content:space-between;gap:16px}.settings-heading-row .settings-fold{flex:1;min-width:0}.settings-heading-row>button{flex-shrink:0;font-size:13px}\n.settings-fold{display:flex;align-items:center;gap:6px;width:100%;padding:0;color:var(--primary-text-color,#212121);text-align:left}.settings-fold span{font-size:14px;font-weight:500;overflow-wrap:anywhere}\n.setting-row{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:var(--fui-touch);padding:var(--fui-row-padding) 0;border-bottom:1px solid var(--divider-color,#e0e0e0)}.setting-row:last-child{border-bottom:0}\n.row-text{flex:1;min-width:0;overflow-wrap:anywhere}.row-text strong{font-size:13px;font-weight:500;line-height:1.35}.row-text small{display:block}.setting-row>.toolbar{gap:0;flex-shrink:0}\n.toggle{display:inline-flex;align-items:center;gap:9px;padding:6px 0;color:var(--primary-text-color,#212121);font-size:12px;font-weight:400;white-space:nowrap;min-height:40px}.toggle:hover{background:transparent}\n.switch-track{display:inline-flex;align-items:center;width:36px;height:20px;border-radius:12px;background:var(--switch-unchecked-track-color,#9e9e9e);padding:2px;flex-shrink:0}.switch-thumb{display:block;width:16px;height:16px;border-radius:50%;background:var(--switch-unchecked-button-color,#fff);box-shadow:0 1px 3px #0003;transition:transform .15s}\n.toggle.on .switch-track{background:color-mix(in srgb,var(--primary-color,#03a9f4) 50%,transparent)}.toggle.on .switch-thumb{transform:translateX(16px);background:var(--primary-color,#03a9f4)}\n.setting-row .toggle>span:last-child,.toggle.icon-only>span:last-child{display:none}\n.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.full{grid-column:1/-1}.field{display:flex;flex-direction:column;gap:6px;min-width:0;font-size:12px}.field>span{color:var(--secondary-text-color,#727272)}\ninput:not([type=checkbox]):not([type=range]),select,textarea{width:100%;min-width:0;border:1px solid var(--divider-color,#bdbdbd);border-radius:4px;padding:11px 10px;color:var(--primary-text-color,#212121);background:var(--input-fill-color,var(--secondary-background-color,#f5f5f5))}\ninput[type=checkbox]{width:18px;height:18px;accent-color:var(--primary-color,#03a9f4)}\n.modal{padding:0;width:800px;max-width:calc(100% - 48px);max-height:90vh;border:0;background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color,#212121);border-radius:var(--ha-dialog-border-radius,12px);box-shadow:0 8px 32px #0004}\n.modal[open]{display:flex;flex-direction:column}.modal::backdrop{background:#0006}\n.modal-head,footer{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 24px;flex-shrink:0}.modal-head{border-bottom:1px solid var(--divider-color,#e0e0e0)}.modal-head h3{font-size:20px;font-weight:400;overflow-wrap:anywhere}.modal-head button{color:var(--secondary-text-color,#727272)}.modal-body{padding:20px 24px;overflow-y:auto}footer{border-top:1px solid var(--divider-color,#e0e0e0);justify-content:flex-end;flex-wrap:wrap}\n.notice,.error{padding:12px 16px;font-size:13px}.notice{color:var(--secondary-text-color,#727272)}.error{color:var(--error-color,#db4437);background:color-mix(in srgb,var(--error-color,#db4437) 8%,transparent)}\n.version-info{font-size:12px;color:var(--secondary-text-color,#727272);margin-top:16px;overflow-wrap:anywhere}\n[hidden]{display:none!important}\n@media(max-width:600px){.card-top{min-height:48px}nav{padding:0 4px}nav button{padding:14px 8px;font-size:13px}.settings-button{width:42px;padding:9px}main{padding:4px 12px 12px}.settings-heading-row{gap:8px}.desktop-only{display:none!important}.modal{max-width:calc(100% - 16px);max-height:96vh;max-height:96dvh}.modal-head,footer{padding:12px 16px}.modal-head h3{font-size:18px}.modal-body{padding:16px}.grid{grid-template-columns:minmax(0,1fr)}.full{grid-column:auto}}\n@media(prefers-reduced-motion:reduce){.chevron,.switch-thumb{transition:none}}\n\n/* Geometry follows the source priority documented in COMPONENTS.md. */\n.fui-account-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}\n.fui-account-tile{aspect-ratio:1/1;min-width:0;min-height:0;position:relative;display:block;padding:16px;border:1px solid var(--divider-color,#e0e0e0);border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,#fff));overflow:hidden}\n.fui-account-label{font-size:13px;font-weight:500;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}\n.fui-account-balance{position:absolute;inset:0;padding:16px;min-width:0;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:var(--primary-text-color,#212121);pointer-events:none}\n.fui-account-value{max-width:100%;font-size:clamp(28px,7vw,48px);font-weight:500;line-height:1.1;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}\n.fui-account-unit{font-size:12px;line-height:1.5}\n.fui-account-description{position:absolute;left:16px;right:16px;bottom:16px;font-size:11px;line-height:1.35;color:var(--secondary-text-color,#727272);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.fui-account-tile.active .fui-account-balance{color:var(--primary-color,#03a9f4)}.fui-account-tile.success .fui-account-balance{color:var(--success-color,#2e7d32)}.fui-account-tile.warning .fui-account-balance{color:var(--warning-color,#f9a825)}.fui-account-tile.error .fui-account-balance{color:var(--error-color,#db4437)}\n@media(max-width:600px){.fui-account-tiles{gap:12px}.fui-account-tile,.fui-account-balance{padding:12px}.fui-account-description{left:12px;right:12px;bottom:12px}}\nfieldset{border:0;padding:0;margin:0;min-width:0}legend,.field-label{font-size:12px;color:var(--secondary-text-color,#727272);margin-bottom:6px}\n.field-error,.modal-save-error{color:var(--error-color,#db4437);font-size:13px;line-height:1.5}.fui-presets{margin-top:8px}.field-unit{align-self:flex-end}\n.check{display:flex;align-items:center;gap:8px;font-size:13px;min-height:32px}.check input{margin:0;flex-shrink:0}.fui-checks{display:flex;gap:8px 16px;flex-wrap:wrap}.fui-check-group{margin:8px 0}\n.fui-check-group .days{display:flex;flex-wrap:wrap;gap:6px}.fui-check-group .days label{position:relative;cursor:pointer}.fui-check-group .days input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.fui-check-group .days span{pointer-events:none;display:block;padding:8px 11px;border:1px solid var(--divider-color,#e0e0e0);border-radius:16px;font-size:12px}.fui-check-group .days input:checked+span{color:var(--primary-color,#03a9f4);background:color-mix(in srgb,var(--primary-color,#03a9f4) 12%,transparent);border-color:transparent}.fui-check-group .days input:focus-visible+span{outline:2px solid var(--primary-color,#03a9f4)}.fui-check-group .days input:disabled+span{opacity:.45}\n.fui-combobox{position:relative}.fui-combobox .field input{padding-right:48px}.fui-combo-toggle{position:absolute;right:1px;top:22px}.fui-options{border:1px solid var(--divider-color,#bdbdbd);border-radius:4px;margin-top:4px;max-height:336px;overflow-y:auto;overscroll-behavior:contain}.fui-option{display:flex;flex-direction:column;align-items:flex-start;text-align:left;width:100%;height:56px;padding:8px 10px;border-radius:0;border-bottom:1px solid var(--divider-color,#e0e0e0)}.fui-option:last-of-type{border-bottom:0}.fui-option strong,.fui-option small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fui-option.active,.fui-option[aria-selected=true]{background:color-mix(in srgb,var(--primary-color,#03a9f4) 8%,transparent)}.fui-options-empty{padding:12px;font-size:13px}\n.import-toolbar{margin:12px 0}.fui-multi>label{margin-top:12px}.fui-selection-list{margin-top:8px;max-height:400px;overflow-y:auto}.fui-selection-group h4{font-size:14px;font-weight:500;margin:12px 0 6px}.cover-option{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--divider-color,#e0e0e0);cursor:pointer}.cover-option>span{min-width:0;display:flex;flex-direction:column;gap:4px;overflow-wrap:anywhere}.cover-option strong{font-size:14px;font-weight:500}.cover-option:has(input:disabled){opacity:.6;cursor:default}\n.position-control{min-width:0;padding:6px 0}.slider-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px;font-size:13px}.slider-head label{color:var(--secondary-text-color,#727272)}.slider-head output{font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}.position-control input[type=range]{appearance:none;-webkit-appearance:none;width:100%;display:block;height:4px;border:0;padding:0;margin:16px 0;border-radius:2px;cursor:pointer;accent-color:var(--primary-color,#03a9f4);background:linear-gradient(to right,var(--primary-color,#03a9f4) 0,var(--primary-color,#03a9f4) var(--range-percent),var(--divider-color,#ddd) var(--range-percent),var(--divider-color,#ddd) 100%)}.position-control input[type=range]::-webkit-slider-thumb{appearance:none;width:16px;height:16px;border-radius:50%;background:var(--primary-color,#03a9f4)}.position-control input[type=range]::-moz-range-thumb{width:16px;height:16px;border:0;border-radius:50%;background:var(--primary-color,#03a9f4)}.slider-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--secondary-text-color,#727272);font-size:11px}.keep-value{font-size:11px;padding:4px 8px}.keep-value.selected{background:color-mix(in srgb,var(--primary-color,#03a9f4) 12%,transparent)}.position-control input:disabled{opacity:.45;cursor:default}\n.white-labels{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.white-control input[type=range]{background:linear-gradient(90deg,#d7e8ff,#fff6d7,#ffc77a)}\n.colour-control{display:flex;flex-direction:column;gap:10px}.colour-wheel{width:min(100%,340px);aspect-ratio:1;border-radius:50%;position:relative;touch-action:none;cursor:crosshair;background:radial-gradient(circle closest-side,#fff 0%,#ffffff00 100%),conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);flex-shrink:0}.colour-wheel:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:4px}.colour-wheel[aria-disabled=true]{opacity:.45;cursor:default}.colour-marker{position:absolute;width:18px;height:18px;border:2px solid white;box-shadow:0 0 0 1px #0009;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}.colour-preview{display:flex;align-items:center;gap:8px;font-size:13px}.colour-preview>span{width:26px;height:26px;border:1px solid var(--divider-color,#ddd);border-radius:4px}\n.season-box{padding:8px 0}.season-dates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:360px;margin:10px 0}.recurrence-controls{display:grid;gap:16px;margin-top:12px}.repeat-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.repeat-line input{max-width:80px}.repeat-line select{max-width:120px}\n.program-group{border-bottom:1px solid var(--divider-color,#e0e0e0)}.program-group-head{display:flex;width:100%;align-items:center;gap:8px;padding:12px 0;color:var(--primary-text-color,#212121);text-align:left;border-radius:4px}.program-group-head strong{font-size:16px;font-weight:500}.program-group-head>span:last-child{margin-left:auto;color:var(--secondary-text-color,#727272);font-size:12px}.program{padding:10px 0;border-bottom:1px solid var(--divider-color,#e0e0e0)}.program-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.program-heading{flex:1;min-width:0}.program-title{display:flex;align-items:center;gap:8px;padding:0;color:var(--primary-text-color,#212121);font-size:15px;text-align:left}.program-title span{overflow-wrap:anywhere}.program-title>.ui-icon+span{margin-left:0}.tags{display:flex;flex-wrap:wrap;gap:4px 10px;margin:6px 0 0 28px}.tags span{font-size:12px;color:var(--secondary-text-color,#727272)}.muted>.program-head,.muted>.ride-info{opacity:.55}.ride{display:flex;justify-content:space-between;gap:16px;padding:8px 0;margin-left:28px;border-top:1px solid var(--divider-color,#e0e0e0)}.ride-info{display:flex;flex-direction:column;gap:3px;min-width:0;overflow-wrap:anywhere}.ride-info strong{font-size:14px;font-weight:500}.ride-info>span{font-size:13px}.ride-actions{align-self:center}.subpanel{border:1px solid var(--divider-color,#e0e0e0);border-radius:8px;padding:16px;margin:12px 0}.ride-editor-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.ride-fold{display:flex;align-items:center;gap:8px;flex:1;min-width:0;padding:4px 0;text-align:left;color:var(--primary-text-color,#212121);border-radius:4px}.ride-fold-text{display:flex;flex-direction:column;gap:5px;min-width:0;overflow-wrap:anywhere}.ride-fold-text strong{font-size:14px;font-weight:500}.ride-fold-text>span{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#727272)}.ride-editor-body{margin-top:16px;padding-top:16px;border-top:1px solid var(--divider-color,#e0e0e0)}\n.overview-panel{border-bottom:1px solid var(--divider-color,#e0e0e0)}.overview-toggle{display:flex;align-items:center;gap:6px;padding:10px 16px;color:var(--secondary-text-color,#727272);font-size:12px;border-radius:0}.overview{padding:0 16px 14px}.sun-row{display:flex;align-items:center;gap:28px;padding:4px 0 12px}.sun-value{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-variant-numeric:tabular-nums}.sun-value .ui-icon{color:var(--primary-color,#03a9f4)}.overview-group+.overview-group{margin-top:14px}.overview-group h4{font-size:11px;font-weight:500;color:var(--secondary-text-color,#727272);margin:0 0 8px}.sensor-grid{display:flex;flex-wrap:wrap;align-items:center;gap:9px 24px}.sensor-value{display:inline-flex;max-width:100%;align-items:center;gap:8px;min-width:0;font-size:13px;line-height:1.5}.sensor-label{min-width:0;overflow-wrap:anywhere}.sensor-state{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;font-variant-numeric:tabular-nums}.sensor-state .ui-icon{width:18px;height:18px;color:var(--secondary-text-color,#727272)}\n.daily-history-row{display:grid;grid-template-columns:42px minmax(0,1fr) auto;align-items:start;gap:10px;padding:10px 0;border-bottom:1px solid var(--divider-color,#e0e0e0);font-size:12px}.daily-history-row:last-child{border-bottom:0}.daily-history-row time{font-variant-numeric:tabular-nums}.daily-command{display:flex;flex-direction:column;gap:3px;min-width:0;overflow-wrap:anywhere}.daily-command strong{font-weight:500;font-size:13px}.daily-command small{font-size:12px}.command-result{display:flex;align-items:center;gap:4px;white-space:nowrap;font-size:11px}.command-result .ui-icon{width:16px;height:16px}.completed .command-result{color:var(--success-color,#2e7d32)}.failed .command-result{color:var(--error-color,#db4437)}.pending .command-result{color:var(--secondary-text-color,#727272)}.failure-reason{overflow-wrap:anywhere}.fui-history-month{margin-left:8px}\n.fui-status-tag{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--secondary-text-color,#727272);margin-right:10px}.fui-status-tag.active{color:var(--primary-color,#03a9f4)}.fui-status-tag.success{color:var(--success-color,#2e7d32)}.fui-status-tag.error{color:var(--error-color,#db4437)}.fui-status-tag.warning{color:var(--warning-color,#f9a825)}.fui-status-tag .ui-icon{width:16px;height:16px}.fui-counter{font-size:12px;color:var(--secondary-text-color,#727272);white-space:nowrap}\n.fui-statistics{overflow-x:auto}.fui-statistics table{width:100%;border-collapse:collapse;font-size:13px}.fui-statistics th,.fui-statistics td{padding:var(--fui-row-padding) 0;border-bottom:1px solid var(--divider-color,#e0e0e0);text-align:left;overflow-wrap:anywhere}.fui-statistics .numeric{text-align:right}.fui-statistics tfoot{font-weight:500}\n.week{display:flex;align-items:center;gap:8px;margin:8px 0}.week strong{flex:1;min-width:0;text-align:center;font-size:14px}.calendar-row{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;align-items:center;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:4px 0}.day-date{display:grid;text-align:center}.calendar-content{min-width:0}.calendar-content .setting-row{border:0}.meal-link{display:inline-block;color:var(--primary-color,#03a9f4);margin-bottom:4px}.calendar-row.empty{line-height:inherit}.calendar-row.empty .row-text strong{color:var(--secondary-text-color,#727272)}.fui-calendar.fui-check-group .days{display:block}.checks{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end}.assignee{font-size:12px;color:var(--secondary-text-color,#727272)}.complete{display:grid;place-items:center;min-width:40px;min-height:40px;cursor:pointer}.completed .row-text strong,.assignee.completed{text-decoration:line-through;color:var(--secondary-text-color,#727272)}\n.language-picker{display:flex;gap:8px}.language-picker button{min-width:70px;border:1px solid var(--divider-color,#e0e0e0);color:var(--primary-text-color,#212121);border-radius:var(--ha-button-border-radius,20px)}.language-picker button[aria-pressed=true]{border-color:var(--primary-color,#03a9f4);background:color-mix(in srgb,var(--primary-color,#03a9f4) 12%,transparent);color:var(--primary-color,#03a9f4)}.language-picker button span{font-size:12px;font-weight:600}.backup-actions{margin-top:12px}\n.howto{line-height:1.6;font-size:14px;padding:12px 0}.howto h2{font-size:20px;font-weight:400;margin:0 0 14px}.howto h3{font-size:16px;margin:24px 0 10px}.howto p{margin:10px 0}.howto ul,.howto ol{padding-left:22px;margin:10px 0}.howto li{margin:8px 0}.howto table{width:100%;border-collapse:collapse;font-size:13px}.howto th,.howto td{padding:10px 8px;border-bottom:1px solid var(--divider-color,#e0e0e0);text-align:left;vertical-align:top}\n.fui-panel-header{min-height:64px;background:var(--ha-card-background,var(--card-background-color,#fff));border-bottom:1px solid var(--divider-color,#e0e0e0);display:flex;align-items:center;padding:0 24px;gap:12px;position:sticky;top:0;z-index:5;flex-wrap:wrap}.fui-panel-header strong{font-size:20px;font-weight:500}.fui-panel-header .grow{flex:1}\n.fui-feedback{padding:12px 16px;font-size:13px;line-height:1.5;overflow-wrap:anywhere}.fui-feedback.info{color:var(--secondary-text-color,#727272)}.fui-feedback.error{color:var(--error-color,#db4437);background:color-mix(in srgb,var(--error-color,#db4437) 8%,transparent)}.fui-feedback.warning{color:var(--primary-text-color,#212121);border-left:4px solid var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 8%,transparent)}.fui-feedback.success{color:var(--success-color,#2e7d32)}.empty:not(.calendar-row){padding:24px 0;color:var(--secondary-text-color,#727272);line-height:1.6}.modal-save-error{margin:0 0 4px}.gm-photo-box{display:grid;gap:8px}.photo-preview{display:block;max-width:100%;max-height:300px;object-fit:contain;margin:auto}.gm-photo-large{display:block;width:100%;max-height:70dvh;object-fit:contain}\n.visually-hidden{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n@media(max-width:600px){.fui-check-group .days{gap:5px}.fui-check-group .days span{padding:8px 10px}.program-head{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 8px}.program-heading{display:contents}.program-title{grid-column:1;grid-row:1;min-width:0}.program-head>.toolbar{grid-column:2;grid-row:1;justify-self:end;gap:4px;flex-wrap:nowrap}.program-head .tags{grid-column:1/-1;grid-row:2;margin-top:0}.ride{gap:10px}.ride-editor-head{align-items:flex-start;flex-wrap:wrap;gap:8px}.ride-fold{flex-basis:100%}.ride-editor-actions{margin-left:28px;justify-content:flex-end;flex:1}.subpanel{padding:12px}.ride-editor-body{margin-top:12px;padding-top:12px}.fui-panel-header{padding:8px 12px;gap:8px}.fui-panel-header strong{font-size:17px}.fui-panel-header>button{font-size:12px;padding:9px}.week{gap:4px}.week strong{font-size:13px}}\n@media(max-width:380px){.daily-history-row{gap:6px;grid-template-columns:36px minmax(0,1fr) auto}.command-result{font-size:10px}}\n";
// Source paths: Shutter Manager 1.4.0. See docs/PROVENANCE.json.
const ICON_PATHS = Object.freeze({
  "sunrise": "<path d=\"M2 17h20M5 21h14M7 17a5 5 0 0 1 10 0M4 12l-2-2m18 2 2-2M12 9V2m-3 3 3-3 3 3\"/>",
  "sunset": "<path d=\"M2 17h20M5 21h14M7 17a5 5 0 0 1 10 0M4 12l-2-2m18 2 2-2M12 2v7m-3-3 3 3 3-3\"/>",
  "lock": "<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V6a4 4 0 0 1 8 0v4m-4 5v2\"/>",
  "unlock": "<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V6a4 4 0 0 1 7.5-2M12 15v2\"/>",
  "temperature": "<path d=\"M9 14.5V5a3 3 0 0 1 6 0v9.5a5 5 0 1 1-6 0M12 8v10\"/><circle cx=\"12\" cy=\"18\" r=\"1\"/>",
  "illuminance": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5\"/>",
  "schedule": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 6v6l4 2\"/>",
  "sensors": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M6.3 6.3a8 8 0 0 0 0 11.4m11.4-11.4a8 8 0 0 1 0 11.4M3.5 3.5a12 12 0 0 0 0 17m17-17a12 12 0 0 1 0 17\"/>",
  "success": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m7 12 3 3 7-7\"/>",
  "failure": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v6m0 4h.01\"/>",
  "trash": "<path d=\"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6\"/>",
  "move": "<path d=\"M14 4H4v16h10M10 12h12m-4-4 4 4-4 4\"/>",
  "copy": "<rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M16 8V3H3v13h5\"/>",
  "edit": "<path d=\"M4 16l12-12 4 4L8 20H4v-4M14 6l4 4\"/>",
  "unknown": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M10 8a2 2 0 1 1 3 2c-1 .5-1 1-1 2m0 4h.01\"/>",
  "settings": "<path d=\"M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.63l-1.92-3.32a.49.49 0 0 0-.6-.22l-2.39.96a7.1 7.1 0 0 0-1.62-.94l-.36-2.54a.49.49 0 0 0-.49-.42h-3.84a.49.49 0 0 0-.49.42l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.49.49 0 0 0-.6.22L2.68 8.85a.49.49 0 0 0 .12.63l2.03 1.58a7.3 7.3 0 0 0 0 1.88L2.8 14.52a.49.49 0 0 0-.12.63l1.92 3.32c.12.22.38.31.6.22l2.39-.96c.49.38 1.03.7 1.62.94l.36 2.54c.04.24.24.42.49.42h3.84c.25 0 .45-.18.49-.42l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.09.48 0 .6-.22l1.92-3.32a.49.49 0 0 0-.12-.63zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z\"/>",
  "help": "<path d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-1-3h2v-2h-2v2zm1-11a4 4 0 0 0-4 4h2a2 2 0 1 1 4 0c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5a4 4 0 0 0-4-4z\"/>",
  "chevron": "<path d=\"M4 6l4 4 4-4\"/>",
  "add": "<path d=\"M12 5v14M5 12h14\"/>",
  "close": "<path d=\"m6 6 12 12M6 18 18 6\"/>",
  "save": "<path d=\"M5 3h12l4 4v14H3V3h2M7 3v6h10V3M7 21v-8h10v8\"/>",
  "up": "<path d=\"m5 15 7-7 7 7\"/>",
  "left": "<g transform=\"rotate(-90 12 12)\"><path d=\"m5 15 7-7 7 7\"/></g>",
  "right": "<g transform=\"rotate(90 12 12)\"><path d=\"m5 15 7-7 7 7\"/></g>",
  "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>",
  "down": "<path d=\"m5 9 7 7 7-7\"/>",
  "media-alarmFilled": "<path fill-rule=\"evenodd\" d=\"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-1 3h2v4.4l3 1.8-1 1.7-4-2.4V7ZM3.5 1.8l1.3 1.5-3.4 2.9L.1 4.7l3.4-2.9Zm17 0 3.4 2.9-1.3 1.5-3.4-2.9 1.3-1.5Z\"/>",
  "media-alarm": "<path fill-rule=\"evenodd\" d=\"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm-1 1h2v5.4l3 1.8-1 1.7-4-2.4V7ZM3.5 1.8l1.3 1.5-3.4 2.9L.1 4.7l3.4-2.9Zm17 0 3.4 2.9-1.3 1.5-3.4-2.9 1.3-1.5Z\"/>",
  "media-previous": "<path fill-rule=\"evenodd\" d=\"M6 5h2v14H6zM18 5v14l-9-7z\"/>",
  "media-next": "<path fill-rule=\"evenodd\" d=\"M16 5h2v14h-2zM6 5l9 7-9 7z\"/>",
  "media-play": "<path fill-rule=\"evenodd\" d=\"M8 5v14l11-7z\"/>",
  "media-pause": "<path fill-rule=\"evenodd\" d=\"M6 5h4v14H6zM14 5h4v14h-4z\"/>",
  "media-stop": "<path fill-rule=\"evenodd\" d=\"M6 6h12v12H6z\"/>",
  "media-star": "<path fill-rule=\"evenodd\" d=\"m12 2.5 2.9 5.9 6.5 1-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-1z\"/>",
  "media-radio": "<path fill-rule=\"evenodd\" d=\"M4 7h16v13H4zM6 3l13-2v2L6 5zM6 9v3h12V9zM7 14h5v4H7zM15 14h3v2h-3z\"/>",
  "media-shuffle": "<path fill-rule=\"evenodd\" d=\"m16 3 5 4-5 4V8h-2l-4 5-4 5H3v-2h2l4-5 4-5h3V3ZM3 6h3l3 4-1.3 1.6L5 8H3V6Zm9 7.4 2 2.6h2v-3l5 4-5 4v-3h-3l-2.3-3 1.3-1.6Z\"/>",
  "media-music": "<path fill-rule=\"evenodd\" d=\"M16 3v11.6a4 4 0 1 0 2 3.4V7h4V3h-6ZM8 6H2v2h6V6Zm0 5H2v2h6v-2Zm-2 5H2v2h4v-2Z\"/>"
});
const ICON_NAMES = Object.freeze(Object.keys(ICON_PATHS));
function icon(name, {expanded = false} = {}) {
  if (!Object.hasOwn(ICON_PATHS, name)) throw new TypeError(`Unknown icon: ${name}`);
  const filled = name === 'settings' || name === 'help' || name.startsWith('media-');
  const chevron = name === 'chevron';
  return `<svg class="ui-icon${filled ? ' filled' : ''}${chevron ? ' chevron' : ''}${chevron && expanded ? ' expanded' : ''}" data-icon="${name}" viewBox="0 0 ${chevron ? '16 16' : '24 24'}" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
}

const MUSIC_PLAYER_CSS = "\n  :host{min-width:0}\n  .music-stack,.music-browser,.music-editor{display:grid;gap:16px;min-width:0}\n  .music-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;min-width:0;padding-bottom:12px;border-bottom:1px solid var(--divider-color,#e0e0e0)}\n  .music-now-playing{flex:1;min-width:0}\n  .music-title{margin:0;font-size:22px;font-weight:600;line-height:1.25;color:var(--primary-text-color,#212121);overflow-wrap:anywhere}\n  .music-detail{margin-top:6px;font-size:13px;line-height:1.4;color:var(--secondary-text-color,#727272);overflow-wrap:anywhere}\n  .music-box{flex:0 1 auto;min-width:0;max-width:38%;text-align:end;font-size:13px;font-weight:500;line-height:1.4;color:var(--secondary-text-color,#727272);overflow-wrap:anywhere}\n  .music-controls{display:grid;gap:12px;min-width:0}\n  .music-transport{display:flex;gap:12px}\n  .music-transport button{flex:1;min-width:0;height:44px;display:grid;place-items:center;padding:0;border-radius:12px;background:var(--secondary-background-color,#f2f2f2);color:var(--primary-text-color,#212121)}\n  .music-transport button:disabled{color:var(--disabled-text-color,#bdbdbd);opacity:1}\n  .music-transport button:hover:enabled{background:color-mix(in srgb,var(--primary-color,#03a9f4) 12%,var(--secondary-background-color,#f2f2f2))}\n  .music-icon{width:20px;height:20px;fill:currentColor;vertical-align:middle}\n  .music-volume{min-width:0}\n  .music-volume ha-control-slider{display:block;width:100%}\n  .music-apple-playback{display:grid;gap:8px;min-width:0}\n  .music-transport [data-action=\"shuffle\"][aria-pressed=\"true\"]{color:var(--primary-color,#03a9f4);background:color-mix(in srgb,var(--primary-color,#03a9f4) 14%,transparent)}\n  #music-seek-control .slider-head label{display:none}\n  #music-seek-control .slider-head{justify-content:flex-end}\n  .music-favorites:empty,#music-favorite-status:empty,#music-player-status:empty{display:none}\n  .music-apple-results [aria-pressed=\"false\"] .music-icon,#music-radio-results [aria-pressed=\"false\"] .music-icon{fill:none;stroke:currentColor;stroke-width:1.7}\n  .music-favorites{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:12px;min-width:0}\n  .music-favorite{display:grid;gap:6px;align-content:start;justify-items:center;min-width:0;min-height:80px;padding:8px;border-radius:12px;background:var(--secondary-background-color,#f2f2f2)}\n  .music-favorite>span:last-child{max-width:100%;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n  .music-station-logo{position:relative;display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;border-radius:8px;background:var(--card-background-color,#fff);color:var(--secondary-text-color,#727272);overflow:hidden}\n  .music-station-logo img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:var(--card-background-color,#fff)}\n  .music-station-row{display:flex;align-items:center;gap:12px;min-width:0}\n  .music-station-row>.setting-row{flex:1;min-width:0}\n  .music-favorite-actions{display:flex;align-items:center;gap:4px;flex-wrap:nowrap}\n  .music-apple-logo{display:block;width:48px;height:48px;flex-shrink:0;border-radius:10px}\n  .music-apple-results .setting-row{min-width:0}\n  .music-results{min-width:0;display:grid;gap:12px}\n  .music-search-line{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:8px}\n  .music-library-nav,.music-manage-nav{display:grid;gap:8px;min-width:0}\n  .music-library-nav{grid-template-columns:repeat(3,minmax(0,1fr))}\n  .music-manage-nav{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .music-library-nav button{border:1px solid var(--divider-color,#ddd)}\n  .music-library-nav button[aria-pressed=\"true\"]{background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);border-color:var(--primary-color,#03a9f4)}\n  .music-catalog-item{display:grid;gap:12px;padding:12px;border:1px solid var(--divider-color,#ddd);border-radius:12px;min-width:0}\n  .music-result-actions{display:grid;grid-template-columns:44px 44px minmax(0,1fr);gap:8px;align-items:stretch}\n  .music-result-actions.is-container{grid-template-columns:44px minmax(0,1fr) minmax(0,1fr)}\n  .music-result-actions.is-radio{grid-template-columns:44px minmax(0,1fr)}\n  .music-result-actions button{padding:8px;min-width:0}\n  .music-result-actions .music-icon{width:22px;height:22px}\n  .music-result-actions [data-action=\"apple-alarm-song\"] .music-icon{fill:currentColor;stroke:none}\n  .music-song-actions{display:flex;justify-content:flex-end}\n  .music-song-actions button{min-width:100px}\n  #music-apple-account:empty,#music-apple-status:empty{display:none}\n  #music-alarm-song-tools{display:grid;gap:12px}\n  .music-source-actions button{min-height:44px}\n  @media(max-width:600px){\n    .music-source-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n    .music-source-actions button{border:1px solid var(--divider-color,#ddd);padding:8px}\n    .music-favorites{grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:10px}\n    .music-favorite{min-height:104px}\n    .music-transport{gap:8px}\n    .music-transport button{height:48px}\n    .music-browser{gap:12px}\n    .music-manage-nav button{padding:8px}\n    #music-search-form>.toolbar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}\n    #music-search-form [data-action=\"manage-favorites\"]{grid-column:1/-1}\n    .music-favorite-actions{flex-wrap:wrap}\n    .music-favorite-actions .program-order button{width:44px;height:44px}\n    .music-favorite-actions .check{min-height:44px;min-width:44px;display:grid;place-items:center}\n  }\n\n  .modal{max-height:90dvh}\n  .modal .modal-body{min-height:0;flex:1;overscroll-behavior:contain}\n  .modal footer:empty{display:none}\n  .modal button{min-height:44px}\n  .modal .modal-head .edit-button{min-width:44px}\n  .modal .row-text{min-width:0;overflow-wrap:anywhere}\n  @media(max-width:600px){\n    .modal{inset:0;margin:0;width:100%;max-width:100%;height:100dvh;max-height:100dvh;border-radius:0}\n    .modal .modal-head{padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px 16px}\n    .modal .modal-body{padding:16px 16px calc(20px + env(safe-area-inset-bottom,0px))}\n    .modal input:not([type=range]):not([type=checkbox]){font-size:16px;min-height:44px}\n  }\n\n/* Canonical music player presentation. Applications do not override these rules. */\n.fui-player-toolbar{display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:0}\n.fui-player-speaker{width:190px;max-width:calc(100% - 64px);min-width:0}\n.fui-player-speaker select{width:100%;min-width:0}\n.fui-player-name{min-width:0;overflow-wrap:anywhere;color:var(--secondary-text-color,#727272)}\n.fui-player-settings{width:48px;height:48px;flex-shrink:0;border-radius:50%;padding:12px;color:var(--secondary-text-color,#727272)}\n.fui-player-settings .ui-icon{width:24px;height:24px}\n.fui-player-heading{display:grid;grid-template-columns:80px minmax(0,1fr);align-items:center;gap:16px;padding:8px 0 16px;border-bottom:1px solid var(--divider-color,#ddd)}\n.fui-player-heading h3{font-size:20px;font-weight:500;line-height:1.3;overflow-wrap:anywhere}\n.fui-player-heading small{display:block;margin-top:6px;overflow-wrap:anywhere}\n.fui-music-artwork{position:relative;display:grid;place-items:center;flex-shrink:0;width:48px;height:48px;border-radius:8px;overflow:hidden;background:var(--secondary-background-color,#f2f2f2);color:var(--primary-color,#03a9f4)}\n.fui-music-artwork img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.fui-player-heading .fui-music-artwork{width:80px;height:80px;border-radius:12px}\n.fui-player-heading .fui-music-artwork .ui-icon{width:40px;height:40px}\n.fui-music-transport{display:flex;align-items:center;justify-content:center;gap:12px}\n.fui-music-transport button{display:grid;place-items:center;flex:0 0 48px;width:48px;height:48px;padding:12px;border-radius:50%}\n.fui-music-transport .fui-music-play{flex-basis:56px;width:56px;height:56px;padding:16px;background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}\n.fui-music-transport .fui-music-play:hover:enabled{background:var(--primary-color,#03a9f4)}\n.fui-music-transport [aria-pressed=\"true\"]{background:color-mix(in srgb,var(--primary-color,#03a9f4) 14%,transparent)}\n.music-favorites{display:grid;grid-template-columns:repeat(auto-fill,64px);gap:10px}\n.music-favorites .fui-music-favorite{display:grid;place-items:center;width:64px;height:64px;min-width:64px;min-height:64px;padding:8px;border-radius:12px;background:var(--secondary-background-color,#f2f2f2)}\n.music-manage-nav{grid-template-columns:minmax(0,1fr)}\n.music-apple-results.no-alarm-songs .music-result-actions:not(.is-container){grid-template-columns:44px minmax(0,1fr)}\n.fui-player-navigation-status:empty{display:none}\n.fui-player-song-tools{display:grid;gap:12px}\n.fui-player-song-list{display:grid;gap:8px;min-width:0}\n.fui-player-settings-list{display:grid;gap:0}\n@media(max-width:360px){.fui-player-heading{grid-template-columns:64px minmax(0,1fr);gap:12px}.fui-player-heading .fui-music-artwork{width:64px;height:64px}.fui-music-transport{gap:8px}}\n\n.modal .edit-button{width:44px;height:44px;min-width:44px;border-radius:50%}\n\n.fui-player-speaker-compact{width:150px}\n";

/** Text/attribute escaping; content parameters explicitly accept trusted application markup. */
function escapeHtml(value = '') {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function dataAttrs(data = {}) {
  return Object.entries(data).map(([key, value]) => {
    if (!/^[a-z][a-z0-9-]*$/.test(key)) throw new TypeError(`Invalid data attribute: ${key}`);
    return ` data-${key}="${escapeHtml(value)}"`;
  }).join('');
}

function actionAttrs(action, data) {
  if (Object.hasOwn(data || {}, 'action')) throw new TypeError('Use the action argument for data-action');
  return ` data-action="${escapeHtml(action)}"${dataAttrs(data)}`;
}

function button({label, action, icon: name, variant = 'text', disabled = false, data = {}}) {
  if (!['text', 'primary', 'danger'].includes(variant)) throw new TypeError('Unknown button variant');
  return `<button type="button" class="${variant === 'text' ? '' : variant}"${actionAttrs(action, data)}${disabled ? ' disabled' : ''}>${name ? icon(name) : ''}<span>${escapeHtml(label)}</span></button>`;
}

/** Shutter Manager's text plus is intentional: do not substitute the generic add SVG. */
function programAddButton({label = 'Programm', action = 'new-program', disabled = false, data = {}} = {}) {
  return `<button type="button" class="primary program-add"${actionAttrs(action, data)}${disabled ? ' disabled' : ''}>+ ${escapeHtml(label)}</button>`;
}

/** Controlled ordering: index/count refer to the sortable group, not the whole list. */
function programOrderButtons({programId, index, count, action = 'move-program', disabled = false, desktopOnly = true, upLabel = 'Nach oben sortieren', downLabel = 'Nach unten sortieren'}) {
  if (typeof programId !== 'string' || !programId) throw new TypeError('Ordering requires a program ID');
  if (!Number.isInteger(index) || !Number.isInteger(count) || count < 1 || index < 0 || index >= count) throw new RangeError('Ordering requires 0 <= index < count');
  const control = (direction, label, glyph, atBoundary) => `<button type="button"${actionAttrs(action, {program:programId, direction})} title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}"${disabled || atBoundary ? ' disabled' : ''}>${glyph}</button>`;
  return `<div class="program-order${desktopOnly ? ' desktop-only' : ''}">${control('up', upLabel, '↑', index === 0)}${control('down', downLabel, '↓', index === count - 1)}</div>`;
}

function iconButton({icon: name, label, action, disabled = false, danger = false, data = {}, desktopOnly = false}) {
  if (!label) throw new TypeError('Icon buttons require a label');
  return `<button type="button" class="edit-button${danger ? ' danger' : ''}${desktopOnly ? ' desktop-only' : ''}"${actionAttrs(action, data)} aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"${disabled ? ' disabled' : ''}>${icon(name)}</button>`;
}

function navigation({label, items, active, settings = true, help = true, settingsLabel = 'Einstellungen', helpLabel = 'Anleitung'}) {
  const navButton = (item, cls = '') => `<button type="button" class="${cls}${item.id === active ? ' selected' : ''}"${actionAttrs('navigate', {page:item.id})} aria-current="${item.id === active ? 'page' : 'false'}"${item.icon ? ` aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}"` : ''}>${item.icon ? icon(item.icon) : escapeHtml(item.label)}</button>`;
  return `<div class="card-top"><nav aria-label="${escapeHtml(label)}">${items.map(item => navButton(item, item.icon ? 'icon-tab' : '')).join('')}</nav>${help ? navButton({id:'help', label:helpLabel, icon:'help'}, 'settings-button') : ''}${settings ? navButton({id:'settings', label:settingsLabel, icon:'settings'}, 'settings-button') : ''}</div>`;
}

function toggle({label, action, checked = false, disabled = false, data = {}, iconOnly = false}) {
  return `<button type="button" class="toggle${checked ? ' on' : ''}${iconOnly ? ' icon-only' : ''}" role="switch" aria-checked="${Boolean(checked)}" aria-label="${escapeHtml(label)}"${actionAttrs(action, data)}${disabled ? ' disabled' : ''}><span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span><span>${escapeHtml(label)}</span></button>`;
}

function filterButton({label, action, selected = false, data = {}}) {
  return `<button type="button" class="filter-button"${actionAttrs(action, data)} aria-pressed="${Boolean(selected)}">${escapeHtml(label)}</button>`;
}

/** id must be unique within the card's ShadowRoot. trailing/content are trusted markup. */
function section({id, title, content = '', trailing = '', expanded = true}) {
  if (!id || /\s/.test(id)) throw new TypeError('Section requires a nonempty ID without whitespace');
  return `<section class="settings-group" data-settings="${escapeHtml(id)}"><div class="settings-heading-row"><button type="button" class="settings-fold" data-ui="collapse" aria-expanded="${Boolean(expanded)}" aria-controls="${escapeHtml(id)}-content">${icon('chevron', {expanded})}<span>${escapeHtml(title)}</span></button>${trailing}</div><div id="${escapeHtml(id)}-content"${expanded ? '' : ' hidden'}>${content}</div></section>`;
}

function row({title, description = '', trailing = ''}) {
  return `<div class="setting-row"><div class="row-text"><strong>${escapeHtml(title)}</strong>${description ? `<small>${escapeHtml(description)}</small>` : ''}</div><div class="toolbar">${trailing}</div></div>`;
}

function field({id, label, value = '', type = 'text', required = false, disabled = false, name, min, max, step, placeholder, maxLength, inputMode, autocomplete, unit = '', hint = '', error = ''}) {
  if (!['text','number','time','date','email','search','url'].includes(type)) throw new TypeError('Unsupported field type');
  const attrs = Object.entries({name,min,max,step,placeholder,maxlength:maxLength,inputmode:inputMode,autocomplete}).filter(([,v])=>v!==undefined).map(([k,v])=>` ${k}="${escapeHtml(v)}"`).join('');
  const described = [hint && id+'-hint',error && id+'-error'].filter(Boolean).join(' ');
  return `<label class="field" for="${escapeHtml(id)}"><span>${escapeHtml(label)}</span><input id="${escapeHtml(id)}" type="${type}" value="${escapeHtml(value)}"${attrs}${required ? ' required' : ''}${disabled ? ' disabled' : ''}${error ? ' aria-invalid="true"' : ''}${described ? ` aria-describedby="${escapeHtml(described)}"` : ''}>${unit?`<small class="field-unit">${escapeHtml(unit)}</small>`:''}${hint?`<small id="${escapeHtml(id)}-hint">${escapeHtml(hint)}</small>`:''}${error?`<small class="field-error" id="${escapeHtml(id)}-error" role="alert">${escapeHtml(error)}</small>`:''}</label>`;
}

function selectField({id, label, value = '', options, disabled = false, name, required = false, hint = '', error = '', hideLabel = false}) {
  const render = option => option.options ? `<optgroup label="${escapeHtml(option.label)}">${option.options.map(render).join('')}</optgroup>` : `<option value="${escapeHtml(option.value)}"${String(option.value) === String(value) ? ' selected' : ''}${option.disabled?' disabled':''}>${escapeHtml(option.label)}</option>`;
  return `<label class="field" for="${escapeHtml(id)}"><span${hideLabel?' class="visually-hidden"':''}>${escapeHtml(label)}</span><select id="${escapeHtml(id)}"${name?` name="${escapeHtml(name)}"`:''}${disabled ? ' disabled' : ''}${required?' required':''}${error?' aria-invalid="true"':''}${hint||error?` aria-describedby="${escapeHtml(id)}-help"`:''}>${options.map(render).join('')}</select>${hint||error?`<small id="${escapeHtml(id)}-help" class="${error?'field-error':''}"${error?' role="alert"':''}>${escapeHtml(error||hint)}</small>`:''}</label>`;
}

/** A native modal: call showModal() after inserting it. Escape and focus stay native. */
function dialog({id, title, content, actions = '', closeLabel = 'Schließen'}) {
  return `<dialog id="${escapeHtml(id)}" class="modal" aria-labelledby="${escapeHtml(id)}-title"><div class="modal-head"><h3 id="${escapeHtml(id)}-title">${escapeHtml(title)}</h3><button type="button" class="edit-button" data-ui="close-dialog" aria-label="${escapeHtml(closeLabel)}" title="${escapeHtml(closeLabel)}">${icon('close')}</button></div><div class="modal-body">${content}</div><footer>${actions}</footer></dialog>`;
}

function notice(message, {error = false} = {}) {
  return `<div class="${error ? 'error' : 'notice'}" role="${error ? 'alert' : 'status'}">${escapeHtml(message)}</div>`;
}

function versionInfo({frontend, backend, ui, label = 'Oberfläche', backendLabel = 'Integration'}) {
  return `<p class="version-info">${escapeHtml(label)} ${escapeHtml(frontend)}${backend ? ` · ${escapeHtml(backendLabel)} ${escapeHtml(backend)}` : ''}${ui ? ` · UI ${escapeHtml(ui)}` : ''}</p>`;
}

/** Bind once per ShadowRoot; the returned function removes the listener on disconnect. */
function bindUI(root, onAction = () => {}) {
  const unbindObjects = bindObjects(root, onAction);
  const handleClick = event => {
    const target = event.target.closest?.('button');
    if (!target || !root.contains(target) || target.disabled) return;
    if (target.dataset.ui === 'collapse') {
      const content = root.getElementById(target.getAttribute('aria-controls'));
      if (!content) return;
      const expanded = target.getAttribute('aria-expanded') !== 'true';
      target.setAttribute('aria-expanded', String(expanded));
      content.hidden = !expanded;
      target.querySelector('.chevron')?.classList.toggle('expanded', expanded);
      return;
    }
    if (target.dataset.ui === 'close-dialog') {
      target.closest('dialog')?.close();
      return;
    }
    if (!target.hasAttribute('data-action')) return;
    // Controlled components: the integration decides whether to commit the change.
    const checked = target.getAttribute('role') === 'switch' ? target.getAttribute('aria-checked') !== 'true' : undefined;
    onAction({action:target.dataset.action, data:{...target.dataset}, checked, element:target, originalEvent:event});
  };
  root.addEventListener('click', handleClick);
  const handleKeydown = event => {
    if (event.key !== 'Tab') return;
    const modal = event.target.closest?.('dialog[open]');
    if (!modal) return;
    const controls = [...modal.querySelectorAll('button,input,select,textarea,a[href],[tabindex]')].filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
    const first = controls[0], last = controls.at(-1);
    if (event.shiftKey && event.target === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && event.target === last) { event.preventDefault(); first?.focus(); }
  };
  root.addEventListener('keydown', handleKeydown);
  return () => { unbindObjects(); root.removeEventListener('click', handleClick); root.removeEventListener('keydown', handleKeydown); };
}


// Content/actions/body/cell-renderers accept trusted application markup, all data text is escaped.
function objectId(id) { if (typeof id !== 'string' || !id || /\s/.test(id)) throw new TypeError('A unique ID without whitespace is required'); return escapeHtml(id); }
function objectAction(action) { return `data-control-action="${escapeHtml(action)}"`; }

function textareaField({id,label,value='',name,rows=3,maxLength,required=false,disabled=false,hint='',error=''}) {
  objectId(id);
  return `<label class="field" for="${escapeHtml(id)}"><span>${escapeHtml(label)}</span><textarea id="${escapeHtml(id)}" rows="${Math.max(1,Number(rows)||3)}"${name?` name="${escapeHtml(name)}"`:''}${maxLength!==undefined?` maxlength="${escapeHtml(maxLength)}"`:''}${required?' required':''}${disabled?' disabled':''}${error?' aria-invalid="true"':''}${hint||error?` aria-describedby="${escapeHtml(id)}-help"`:''}>${escapeHtml(value)}</textarea>${hint||error?`<small id="${escapeHtml(id)}-help" class="${error?'field-error':''}"${error?' role="alert"':''}>${escapeHtml(error||hint)}</small>`:''}</label>`;
}

function numberControl({id,label,value='',presets=[],action='number-change',...options}) {
  objectId(id);
  return `<div class="fui-number" ${objectAction(action)}>${field({id,label,value,type:'number',...options})}${presets.length?`<div class="toolbar fui-presets" role="group" aria-label="${escapeHtml(label)} – Schnellwerte">${presets.map(p=>`<button type="button" data-ui-preset="${escapeHtml(typeof p==='object'?p.value:p)}"${options.disabled?' disabled':''}>${escapeHtml(typeof p==='object'?p.label:p)}</button>`).join('')}</div>`:''}</div>`;
}

function checkboxGroup({id,label,items,values=[],action='selection-change',disabled=false,days=false}) {
  objectId(id);const selected=new Set(values.map(String));
  return `<fieldset class="fui-check-group" id="${escapeHtml(id)}" data-ui-checks ${objectAction(action)}><legend>${escapeHtml(label)}</legend><div class="${days?'days':'fui-checks'}">${items.map((item,i)=>`<label class="${days?'':'check'}"${item.description?` title="${escapeHtml(item.description)}"`:''}><input type="checkbox" value="${escapeHtml(item.value??item.id)}" aria-label="${escapeHtml(item.description||item.label)}"${selected.has(String(item.value??item.id))?' checked':''}${disabled||item.disabled?' disabled':''}><span>${escapeHtml(item.label)}</span></label>`).join('')}</div></fieldset>`;
}

function weekdayPicker({id,label='Wochentage',values=[],action='weekdays-change',disabled=false,labels=['Mo','Di','Mi','Do','Fr','Sa','So']}={}) {
  return checkboxGroup({id,label,values,action,disabled,days:true,items:labels.map((label,value)=>({value,label}))}).replace('data-ui-checks','data-ui-checks data-value-type="number"');
}

function combobox({id,label,items,value='',selected='',action='combobox-select',placeholder='Suchen …',required=false,disabled=false,emptyLabel='Keine passenden Einträge gefunden.'}) {
  objectId(id);
  return `<div class="fui-combobox" id="${escapeHtml(id)}-control" data-ui-combobox data-selected="${escapeHtml(selected)}" ${objectAction(action)}>${field({id,label,value,placeholder,required,disabled,autocomplete:'off'}).replace('<input ',`<input role="combobox" aria-autocomplete="list" aria-controls="${escapeHtml(id)}-options" aria-expanded="false" `)}<button type="button" class="edit-button fui-combo-toggle" data-ui-combo-toggle aria-label="${escapeHtml(label)} aufklappen"${disabled?' disabled':''}>${icon('down')}</button><div class="fui-options" id="${escapeHtml(id)}-options" role="listbox" aria-label="${escapeHtml(label)}" hidden>${items.map((item,i)=>`<button type="button" class="fui-option" role="option" tabindex="-1" id="${escapeHtml(id)}-option-${i}" data-ui-option data-value="${escapeHtml(item.value??item.id)}" data-label="${escapeHtml(item.label)}" aria-selected="${String(String(item.value??item.id)===String(selected))}"${item.disabled?' disabled':''}><strong>${escapeHtml(item.label)}</strong>${item.description?`<small>${escapeHtml(item.description)}</small>`:''}</button>`).join('')}<div class="fui-options-empty" role="status" hidden>${escapeHtml(emptyLabel)}</div></div></div>`;
}

function multiSelect({id,label='Auswahl',items,values=[],action='selection-change',search=true,all=true,selectedFirst=false,disabled=false,searchLabel='Name oder Entität suchen',allLabel='Alle sichtbaren auswählen',clearLabel='Auswahl aufheben',emptyLabel='Keine Treffer für diese Auswahl.'}) {
  objectId(id);const selected=new Set(values.map(String)),groups=[...new Set(items.map(i=>i.group||''))];
  return `<fieldset class="fui-multi" id="${escapeHtml(id)}" data-ui-multi ${objectAction(action)} data-selected-first="${selectedFirst}"><legend>${escapeHtml(label)}</legend>${search?field({id:id+'-search',label:searchLabel,type:'search',disabled}):''}${all?`<div class="toolbar import-toolbar"><button type="button" data-ui-select-all${disabled?' disabled':''}>${escapeHtml(allLabel)}</button><button type="button" data-ui-select-none${disabled?' disabled':''}>${escapeHtml(clearLabel)}</button></div>`:''}<div class="fui-selection-list">${groups.map(group=>`<section class="fui-selection-group" data-selection-group>${group?`<h4>${escapeHtml(group)}</h4>`:''}${items.filter(i=>(i.group||'')===group).sort((a,b)=>selectedFirst?Number(selected.has(String(b.value??b.id)))-Number(selected.has(String(a.value??a.id))):0).map(item=>`<label class="cover-option" data-selection-row data-search="${escapeHtml([item.label,item.description,item.value??item.id].filter(Boolean).join(' ').toLocaleLowerCase())}"><input type="checkbox" value="${escapeHtml(item.value??item.id)}"${selected.has(String(item.value??item.id))?' checked':''}${disabled||item.disabled?' disabled':''}><span><strong>${escapeHtml(item.label)}</strong>${item.description?`<small>${escapeHtml(item.description)}</small>`:''}${item.hint?`<small>${escapeHtml(item.hint)}</small>`:''}</span></label>`).join('')}</section>`).join('')}</div><p class="hint fui-selection-empty" role="status"${items.length?' hidden':''}>${escapeHtml(emptyLabel)}</p><small data-selection-count aria-live="polite">${items.filter(i=>selected.has(String(i.value??i.id))).length} ausgewählt</small></fieldset>`;
}

function rangeControl({id,label,value=0,min=0,max=100,step=1,unit='%',action='range-change',keepLabel='Unverändert',allowKeep=true,disabled=false,reverse=false}) {
  objectId(id);if(!Number.isFinite(min)||!Number.isFinite(max)||max<=min||!Number.isFinite(step)||step<=0)throw new RangeError('Invalid range');
  const keep=value===null,n=keep?min:Math.max(min,Math.min(max,Number(value)));if(!Number.isFinite(n))throw new TypeError('Invalid range value');
  const position=reverse?max-n+min:n,percent=(position-min)/(max-min)*100;
  return `<div class="position-control" data-ui-range id="${escapeHtml(id)}-control" ${objectAction(action)} data-unit="${escapeHtml(unit)}" data-keep="${keep}" data-keep-label="${escapeHtml(keepLabel)}" data-reverse="${reverse}"><div class="slider-head"><label for="${escapeHtml(id)}">${escapeHtml(label)}</label><output for="${escapeHtml(id)}">${escapeHtml(keep?keepLabel:n+(unit?' '+unit:''))}</output></div><input id="${escapeHtml(id)}" type="range" min="${min}" max="${max}" step="${step}" value="${position}" aria-label="${escapeHtml(label)}" aria-valuetext="${escapeHtml(keep?keepLabel:n+(unit?' '+unit:''))}" style="--range-percent:${percent}%"${disabled?' disabled':''}>${allowKeep?`<div class="slider-foot"><button type="button" class="keep-value${keep?' selected':''}" data-ui-keep aria-pressed="${keep}"${disabled?' disabled':''}>${escapeHtml(keepLabel)}</button></div>`:''}</div>`;
}

function whiteTemperatureControl({id,label='Weißtöne',value=4000,min=2000,max=6500,action='temperature-change',disabled=false,coldLabel='Kaltweiß',warmLabel='Warmweiß'}) {
  return `<div class="white-control"><div class="white-labels"><span>${escapeHtml(coldLabel)}</span><span>${escapeHtml(warmLabel)}</span></div>${rangeControl({id,label,value,min,max,step:1,unit:'K',action,allowKeep:false,disabled,reverse:true})}<div class="white-labels hint"><span>${max} K</span><span>${min} K</span></div></div>`;
}

function parseColour(value) {
  if(Array.isArray(value)&&value.length===3&&value.every(n=>Number.isFinite(n)&&n>=0&&n<=255))return value.map(Math.round);
  if(typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value))return [1,3,5].map(i=>parseInt(value.slice(i,i+2),16));
  throw new TypeError('Colour requires #RRGGBB or three RGB numbers');
}
function rgbToHSV(rgb) { const [r,g,b]=parseColour(rgb).map(n=>n/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;let h=0;if(d)h=max===r?((g-b)/d)%6:max===g?(b-r)/d+2:(r-g)/d+4;return {h:(h*60+360)%360,s:max?d/max:0,v:max}; }
function hsvToRGB(h,s,v=1) { if(![h,s,v].every(Number.isFinite)||s<0||s>1||v<0||v>1)throw new RangeError('Invalid HSV colour');h=((h%360)+360)%360;const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;return (h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x]).map(n=>Math.round((n+m)*255)); }
function colourPicker({id,label='Farbe',value='#FF7000',action='colour-change',disabled=false}) {
  objectId(id);const rgb=parseColour(value),{h,s}=rgbToHSV(rgb),a=h*Math.PI/180,hex='#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join('');
  return `<div class="colour-control" id="${escapeHtml(id)}" data-ui-colour ${objectAction(action)} data-rgb="${rgb.join(',')}"><span class="field-label">${escapeHtml(label)}</span><div class="colour-wheel" tabindex="${disabled?-1:0}" role="group" aria-label="${escapeHtml(label)}: Pfeiltasten zum Wählen, Pos1 für Weiß" aria-disabled="${disabled}" aria-describedby="${escapeHtml(id)}-value"><span class="colour-marker" style="left:${50+Math.sin(a)*s*50}%;top:${50-Math.cos(a)*s*50}%;background:${hex}"></span></div><div class="colour-preview"><span data-colour-swatch style="background:${hex}"></span><output id="${escapeHtml(id)}-value" aria-live="polite">${hex.toUpperCase()}</output></div></div>`;
}

function timeWindow({id,label='Zeitfenster',start='00:00',end='00:00',action='time-window-change',disabled=false,startLabel='Von',endLabel='Bis'}) {
  objectId(id);return `<fieldset class="fui-time-window" id="${escapeHtml(id)}" data-ui-time-window ${objectAction(action)}><legend>${escapeHtml(label)}</legend><div class="grid">${field({id:id+'-start',name:'start',label:startLabel,value:start,type:'time',required:true,disabled})}${field({id:id+'-end',name:'end',label:endLabel,value:end,type:'time',required:true,disabled})}</div><small>Gleiche Uhrzeit = ganztägig. Zeitfenster über Mitternacht sind möglich.</small></fieldset>`;
}
function parseMonthDay(value) {
  const m=String(value).match(/^(\d{1,2})\.(\d{1,2})\.?$/);if(!m)return null;
  const day=Number(m[1]),month=Number(m[2]),date=new Date(Date.UTC(2000,month-1,day));
  return date.getUTCMonth()===month-1&&date.getUTCDate()===day?`${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`:null;
}
function seasonPicker({id,label='Gültigkeitszeitraum',enabled=false,start='04-01',end='10-31',action='season-change',disabled=false}) {
  objectId(id);const display=s=>/^\d{2}-\d{2}$/.test(s)?s.slice(3)+'.'+s.slice(0,2):s;
  return `<fieldset class="season-box" id="${escapeHtml(id)}" data-ui-season ${objectAction(action)}><legend>${escapeHtml(label)}</legend><label class="check"><input type="checkbox" data-season-enabled${enabled?' checked':''}${disabled?' disabled':''}>Saison einschränken</label><div class="season-dates"${enabled?'':' hidden'}>${field({id:id+'-start',name:'start',label:'Von (TT.MM.)',value:display(start),placeholder:'01.04.',maxLength:6,inputMode:'numeric',disabled:disabled||!enabled})}${field({id:id+'-end',name:'end',label:'Bis (TT.MM.)',value:display(end),placeholder:'31.10.',maxLength:6,inputMode:'numeric',disabled:disabled||!enabled})}</div><small>Der Zeitraum darf über den Jahreswechsel reichen.</small></fieldset>`;
}

function dateRange({id,label='Zeitraum',start='',end='',action='date-range-change',disabled=false,optionalEnd=true}) {
  objectId(id);return `<fieldset id="${escapeHtml(id)}" data-ui-date-range ${objectAction(action)}><legend>${escapeHtml(label)}</legend><div class="grid">${field({id:id+'-start',name:'start',label:'Von',value:start,type:'date',required:true,disabled})}${field({id:id+'-end',name:'end',label:optionalEnd?'Bis (optional)':'Bis',value:end,type:'date',min:start||undefined,required:!optionalEnd,disabled})}</div></fieldset>`;
}

function recurrenceEditor({id,label='Wiederholung',value={},action='recurrence-change',disabled=false,people=[]}) {
  objectId(id);const kind=value.kind||'once',unit=kind==='daily'?'day':kind==='yearly'?'year':kind.startsWith('monthly')?'month':'week',start=value.start||'',days=value.weekdays||[],repeating=kind!=='once';
  return `<fieldset class="recurrence"${disabled?' disabled':''} id="${escapeHtml(id)}" data-ui-recurrence ${objectAction(action)}><legend>${escapeHtml(label)}</legend>${dateRange({id:id+'-dates',start,end:value.end||'',disabled})}<label class="check"><input type="checkbox" name="repeating"${repeating?' checked':''}${disabled?' disabled':''}>${icon('schedule')}Wiederkehrend</label><div class="recurrence-controls"${repeating?'':' hidden'}><div class="repeat-line"><span>Wiederholen alle</span><input type="number" name="interval" min="1" max="365" value="${escapeHtml(value.interval??1)}" aria-label="Wiederholungsabstand"${disabled||!repeating?' disabled':''}><select name="unit" aria-label="Wiederholungseinheit"${disabled||!repeating?' disabled':''}>${[['day','Tag'],['week','Woche'],['month','Monat'],['year','Jahr']].map(([v,l])=>`<option value="${v}"${unit===v?' selected':''}>${l}</option>`).join('')}</select></div><label class="field" data-month-mode><span>Monatliches Muster</span><select name="month_mode"${disabled?' disabled':''}><option value="date"${kind!=='monthly_nth'?' selected':''}>Am Tag des Startdatums</option><option value="nth"${kind==='monthly_nth'?' selected':''}>An einem bestimmten Wochentag</option></select></label><label class="field" data-nth><span>Welcher im Monat?</span><select name="nth"${disabled?' disabled':''}>${[[1,'Erster'],[2,'Zweiter'],[3,'Dritter'],[4,'Vierter'],[5,'Fünfter'],[-1,'Letzter']].map(([v,l])=>`<option value="${v}"${Number(value.nth??1)===v?' selected':''}>${l}</option>`).join('')}</select></label>${weekdayPicker({id:id+'-days',values:days,disabled})}${people.length?`<label class="check"><input type="checkbox" name="alternating"${value.alternating?' checked':''}${disabled?' disabled':''}>Abwechselnd</label><label class="field" data-first-person><span>Wer beginnt?</span><select name="first_person"${disabled?' disabled':''}>${people.map(p=>`<option value="${escapeHtml(p)}"${value.first_person===p?' selected':''}>${escapeHtml(p)}</option>`).join('')}</select></label>`:''}<small class="recurrence-hint" aria-live="polite"></small></div></fieldset>`;
}

function programGroup({id,title,count,content='',expanded=true}) {
  objectId(id);return `<section class="program-group" id="${escapeHtml(id)}"><button type="button" class="program-group-head" data-ui="collapse" aria-expanded="${expanded}" aria-controls="${escapeHtml(id)}-content">${icon('chevron',{expanded})}<strong>${escapeHtml(title)}</strong><span>${escapeHtml(count??'')}</span></button><div id="${escapeHtml(id)}-content"${expanded?'':' hidden'}>${content}</div></section>`;
}
function programRow({id,title,meta=[],enabled=true,expanded=false,content='',actions='',index=0,count=1,editable=true,sortable=true,copyable=true,disabled=false}) {
  objectId(id);const data={program:id};
  const tools=(editable&&sortable?programOrderButtons({programId:id,index,count,disabled}):'')+toggle({label:title+' aktiv',action:'program-enabled',checked:enabled,disabled,data,iconOnly:true})+(editable&&copyable?iconButton({icon:'copy',label:'Programm kopieren',action:'copy-program',data,disabled,desktopOnly:true}):'')+(editable?iconButton({icon:'edit',label:'Programm bearbeiten',action:'edit-program',data,disabled}):'')+actions;
  return `<section class="program${enabled?'':' muted'}"><div class="program-head"><div class="program-heading"><button type="button" class="program-title" data-ui="collapse" aria-expanded="${expanded}" aria-controls="${escapeHtml(id)}-content">${icon('chevron',{expanded})}<span>${escapeHtml(title)}</span></button><div class="tags">${meta.map(t=>`<span>${escapeHtml(t)}</span>`).join('')}</div></div><div class="toolbar">${tools}</div></div><div id="${escapeHtml(id)}-content"${expanded?'':' hidden'}>${content}</div></section>`;
}
function actionRow({title,description='',detail='',actions='',enabled=true}) {
  return `<div class="ride${enabled?'':' muted'}"><div class="ride-info"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(description)}</span>${detail?`<small>${escapeHtml(detail)}</small>`:''}</div><div class="toolbar ride-actions">${actions}</div></div>`;
}
function actionEditor({id,title,summary='',content='',actions='',expanded=true}) {
  objectId(id);return `<section class="subpanel"><div class="ride-editor-head"><button type="button" class="ride-fold" data-ui="collapse" aria-controls="${escapeHtml(id)}-body" aria-expanded="${expanded}">${icon('chevron',{expanded})}<span class="ride-fold-text"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(summary)}</span></span></button><div class="toolbar ride-editor-actions">${actions}</div></div><div id="${escapeHtml(id)}-body" class="ride-editor-body"${expanded?'':' hidden'}>${content}</div></section>`;
}
function foldControls({scopeId,expandLabel='Alle aufklappen',collapseLabel='Alle zuklappen'}) {
  objectId(scopeId);return `<div class="toolbar"><button type="button" data-ui-fold-all="true" data-scope="${escapeHtml(scopeId)}">${escapeHtml(expandLabel)}</button><button type="button" data-ui-fold-all="false" data-scope="${escapeHtml(scopeId)}">${escapeHtml(collapseLabel)}</button></div>`;
}
function sensorOverview({id,title='Messwerte',expanded=true,sunrise='',sunset='',groups=[]}) {
  objectId(id);return `<div class="overview-panel"><button type="button" class="overview-toggle" data-ui="collapse" aria-controls="${escapeHtml(id)}-content" aria-expanded="${expanded}">${icon('chevron',{expanded})}<span>${escapeHtml(title)}</span></button><section class="overview" id="${escapeHtml(id)}-content"${expanded?'':' hidden'}>${sunrise||sunset?`<div class="sun-row">${[['sunrise',sunrise,'Sonnenaufgang'],['sunset',sunset,'Sonnenuntergang']].filter(([,v])=>v).map(([name,value,label])=>`<span class="sun-value" title="${label}" aria-label="${label} ${escapeHtml(value)}">${icon(name)}<span>${escapeHtml(value)}</span></span>`).join('')}</div>`:''}${groups.map(group=>`<section class="overview-group"><h4>${escapeHtml(group.title)}</h4><div class="sensor-grid">${group.items.map(item=>`<div class="sensor-value"><span class="sensor-label">${escapeHtml(item.label)}</span><span class="sensor-state" title="${escapeHtml(item.value)}">${icon(item.icon||'unknown')}<span${item.icon==='lock'||item.icon==='unlock'?' class="visually-hidden"':''}>${escapeHtml(item.value)}</span></span></div>`).join('')}</div></section>`).join('')}</section></div>`;
}
function statusBadge({label,state='neutral',icon:iconName}) {
  if(!['neutral','active','success','warning','error','paused'].includes(state))throw new TypeError('Unknown status state');
  return `<span class="fui-status-tag ${state}">${iconName?icon(iconName):''}${escapeHtml(label)}</span>`;
}
function counter(value,label='') { return `<small class="fui-counter"${label?` aria-label="${escapeHtml(label)}"`:''}>${escapeHtml(value)}</small>`; }
/** Static account summary. Values, units, status and permissions belong to the host. */
function accountTile({id,label,value,unit='',status='',state='neutral',description='',details=''}) {
  objectId(id);
  if(!['neutral','active','success','warning','error'].includes(state))throw new TypeError('Unknown account state');
  return `<article class="fui-account-tile ${state}" id="${escapeHtml(id)}" aria-labelledby="${escapeHtml(id)}-label"${details?` aria-describedby="${escapeHtml(id)}-details" title="${escapeHtml(details)}"`:''}><h4 class="fui-account-label" id="${escapeHtml(id)}-label" title="${escapeHtml(label)}">${escapeHtml(label)}</h4><div class="fui-account-balance"><strong class="fui-account-value">${escapeHtml(value)}</strong><span class="fui-account-unit">${escapeHtml([unit,status].filter(Boolean).join(' '))}</span></div>${description?`<p class="fui-account-description" title="${escapeHtml(description)}">${escapeHtml(description)}</p>`:''}${details?`<span class="visually-hidden" id="${escapeHtml(id)}-details">${escapeHtml(details)}</span>`:''}</article>`;
}
/** Always two equal columns, including mobile and single-account views. */
function accountTiles({content,label='Zeitkonten'}) {
  return `<div class="fui-account-tiles" role="group" aria-label="${escapeHtml(label)}">${content}</div>`;
}
function historyList({entries,emptyLabel='Noch keine Einträge vorhanden.'}) {
  if(!entries.length)return emptyState(emptyLabel);
  return `<div class="daily-history" role="list">${entries.map(entry=>{
    const failed=entry.status==='error',pending=entry.status==='pending',result=entry.result||(failed?'Fehlgeschlagen':pending?'Wartet':'Erfolgreich');
    return `<div class="daily-history-row ${failed?'failed':pending?'pending':'completed'}" role="listitem"><time${entry.datetime?` datetime="${escapeHtml(entry.datetime)}"`:''}>${escapeHtml(entry.time)}</time><div class="daily-command"><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(entry.description)}</small>${entry.detail?`<small class="failure-reason">${escapeHtml(entry.detail)}</small>`:''}</div><span class="command-result">${icon(failed?'failure':pending?'schedule':'success')}${escapeHtml(result)}</span></div>`;
  }).join('')}</div>`;
}
function groupedHistory({id,title='Verlauf',groups,expanded=false}) {
  objectId(id);return section({id,title,expanded,trailing:counter(groups.reduce((n,g)=>n+g.entries.length,0),'Einträge'),content:groups.map((g,i)=>`<div class="fui-history-month">${section({id:id+'-group-'+i,title:g.title,expanded:g.expanded??false,trailing:counter(g.entries.length),content:historyList({entries:g.entries})})}</div>`).join('')||emptyState('Noch keine Einträge vorhanden.')});
}
function statisticsTable({label='Statistik',columns,rows,totals}) {
  if(!columns.length)throw new TypeError('Statistics needs columns');
  const cells=(values,tag)=>columns.map((col,i)=>`<${tag}${tag==='th'?' scope="col"':''}${col.align==='right'?' class="numeric"':''}>${escapeHtml(values[i])}</${tag}>`).join('');
  return `<div class="fui-statistics"><table aria-label="${escapeHtml(label)}"><thead><tr>${cells(columns.map(c=>c.label),'th')}</tr></thead><tbody>${rows.map(values=>`<tr>${cells(values,'td')}</tr>`).join('')}</tbody>${totals?`<tfoot><tr>${cells(totals,'td')}</tr></tfoot>`:''}</table></div>`;
}
function dateNavigation({label,previousLabel='Vorherige Woche',nextLabel='Nächste Woche',todayLabel='Heute',previousAction='previous-period',nextAction='next-period',todayAction='today',disabled=false}) {
  return `<div class="week">${iconButton({icon:'left',label:previousLabel,action:previousAction,disabled})}<strong>${escapeHtml(label)}</strong>${button({label:todayLabel,action:todayAction,disabled})}${iconButton({icon:'right',label:nextLabel,action:nextAction,disabled})}</div>`;
}
function dateKey(date) {return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
function calendarDates(start,count=7) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(start)||!Number.isInteger(count)||count<1||count>366)throw new TypeError('Invalid calendar range');
  const first=new Date(start+'T12:00:00');if(!Number.isFinite(first.getTime())||dateKey(first)!==start)throw new TypeError('Invalid calendar date');
  return Array.from({length:count},(_,i)=>{const day=new Date(first);day.setDate(day.getDate()+i);return dateKey(day);});
}
function safeLink(value) {try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?escapeHtml(u.href):'';}catch{return '';}}
function weekCalendar({id,start,entries=[],locale='de-DE',today='',emptyLabel='Eintrag hinzufügen',action='open-day'}) {
  objectId(id);return `<div id="${escapeHtml(id)}" class="days fui-calendar">${calendarDates(start).map(date=>{const entry=entries.find(e=>e.date===date),day=new Date(date+'T12:00:00'),link=entry?.link&&safeLink(entry.link);return `<article class="calendar-row${entry?'':' empty'}${date===today?' today':''}" data-ui-calendar-day="${date}" ${objectAction(action)}><div class="day-date"><b>${escapeHtml(day.toLocaleDateString(locale,{weekday:'short'}))}</b><small>${escapeHtml(day.toLocaleDateString(locale,{day:'2-digit',month:'2-digit'}))}</small></div><div class="calendar-content"><div class="setting-row"><div class="row-text"><strong>${escapeHtml(entry?.title||emptyLabel)}</strong>${entry?.description?`<small>${escapeHtml(entry.description)}</small>`:''}</div><div class="toolbar">${entry?.actions||iconButton({icon:entry?'edit':'add',label:entry?'Eintrag bearbeiten':emptyLabel,action,data:{date}})}</div></div>${link?`<a class="meal-link" href="${link}" target="_blank" rel="noopener">Link öffnen</a>`:''}</div></article>`;}).join('')}</div>`;
}
function completionRow({id,title,description='',people=[],action='completion-change',readOnly=false}) {
  objectId(id);const completed=people.length&&people.every(p=>p.completed);
  return `<div class="setting-row${completed?' completed':''}"><div class="row-text"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(description)}</small></div><div class="checks">${people.map(p=>readOnly?`<span class="assignee${p.completed?' completed':''}">${escapeHtml(p.label)}${p.completed?icon('success'):''}</span>`:`<label class="complete" ${objectAction(action)} data-ui-completion data-id="${escapeHtml(id)}" data-person="${escapeHtml(p.id)}"><input type="checkbox" aria-label="${escapeHtml(title+' – '+p.label)}"${p.completed?' checked':''}${p.disabled?' disabled':''}><span class="visually-hidden">${escapeHtml(p.label)}</span></label>`).join('')}</div></div>`;
}
function dayAgenda({id,days}) {objectId(id);return days.map((day,i)=>section({id:id+'-'+i,title:day.title,expanded:day.expanded??true,trailing:counter(day.count??'',day.countLabel||''),content:day.content||''})).join('');}
function languagePicker({value='de',action='language-change',languages=[{id:'de',label:'Deutsch',short:'DE',flag:'🇩🇪'},{id:'en',label:'English',short:'EN',flag:'🇬🇧'}] }={}) {
  return `<div class="language-picker" role="group" aria-label="Sprache">${languages.map(l=>`<button type="button" data-action="${escapeHtml(action)}" data-language="${escapeHtml(l.id)}" aria-pressed="${l.id===value}" title="${escapeHtml(l.label)}">${escapeHtml(l.flag||'')} <span>${escapeHtml(l.short||l.id)}</span></button>`).join('')}</div>`;
}
function backupControls({id='backup',exportAction='export-backup',importAction='import-backup',exportLabel='Sicherung erstellen',importLabel='Sicherung wiederherstellen',disabled=false,maxBytes=2*1024*1024}={}) {
  objectId(id);return `<div id="${escapeHtml(id)}" data-ui-backup ${objectAction(importAction)} data-max-bytes="${Number(maxBytes)}"><div class="toolbar backup-actions">${button({label:exportLabel,action:exportAction,disabled})}<button type="button" data-ui-import${disabled?' disabled':''}>${escapeHtml(importLabel)}</button></div><input type="file" accept="application/json,.json" aria-label="Sicherungsdatei" hidden${disabled?' disabled':''}><div data-backup-feedback></div></div>`;
}
function helpContent({title='',content=''}) {return `<article class="howto">${title?`<h2>${escapeHtml(title)}</h2>`:''}${content}</article>`;}
function panelHeader({title,dirty=false,busy=false,menu=true,reload=true,save=true,menuAction='menu',reloadAction='reload',saveAction='save',saveLabel='Änderungen speichern',savedLabel='Gespeichert'}) {
  return `<header class="fui-panel-header">${menu?iconButton({icon:'menu',label:'Menü öffnen',action:menuAction}):''}<strong>${escapeHtml(title)}</strong><span class="grow"></span>${reload?button({label:'Neu laden',action:reloadAction,disabled:busy}):''}${save?busyButton({label:dirty?saveLabel:savedLabel,busy,disabled:!dirty,action:saveAction}):''}</header>`;
}
function feedback(message,{kind='info'}={}) {
  if(!['info','success','warning','error'].includes(kind))throw new TypeError('Unknown feedback kind');
  return `<div class="fui-feedback ${kind}" role="${kind==='error'?'alert':'status'}">${escapeHtml(message)}</div>`;
}
function formError(message) {return `<p class="modal-save-error" role="alert"${message?'':' hidden'}>${escapeHtml(message)}</p>`;}
function emptyState(message,{actionContent=''}={}) {return `<div class="empty" role="status">${escapeHtml(message)}${actionContent?`<div class="toolbar">${actionContent}</div>`:''}</div>`;}
function loadingState(label='Wird geladen …') {return `<p class="hint fui-loading" role="status" aria-live="polite" aria-busy="true">${escapeHtml(label)}</p>`;}
function busyButton({label='Speichern',busy=false,busyLabel='Speichern …',disabled=false,action='save',variant='primary',data={}}={}) {return button({label:busy?busyLabel:label,disabled:disabled||busy,action,variant,data}).replace('<button ',`<button aria-busy="${busy}" `);}
function confirmDialog({id,title='Eintrag löschen?',message,confirmLabel='Löschen',cancelLabel='Abbrechen',confirmAction='confirm',cancelAction='cancel',danger=true}) {
  return dialog({id,title,content:`<p>${escapeHtml(message)}</p>`,actions:button({label:cancelLabel,action:cancelAction}).replace('data-action=', 'data-ui-cancel-action=')+button({label:confirmLabel,action:confirmAction,variant:danger?'danger':'primary'})});
}
function photoPreview({src,alt='Foto',large=false}) {
  if(!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(src||''))throw new TypeError('A JPEG/PNG/WebP data URL is required');
  return `<img class="${large?'gm-photo-large':'photo-preview'}" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}">`;
}
function photoPicker({id,label='Foto (optional)',src='',action='photo-change',disabled=false}) {
  objectId(id);return `<div class="gm-photo-box" id="${escapeHtml(id)}" data-ui-photo ${objectAction(action)}><span class="field-label">${escapeHtml(label)}</span><div class="toolbar"><button type="button" data-ui-photo-choose${disabled?' disabled':''}>Foto wählen</button><button type="button" data-ui-photo-remove${src?'':' hidden'}${disabled?' disabled':''}>Foto entfernen</button></div><input type="file" accept="image/jpeg,image/png,image/webp" hidden aria-label="${escapeHtml(label)}"${disabled?' disabled':''}><div data-photo-preview>${src?photoPreview({src}):''}</div><small data-photo-status role="status">${src?'Foto vorhanden.':'JPG / PNG / WebP · bis 20 MB · wird automatisch verkleinert.'}</small><div data-photo-error></div></div>`;
}
function photoDialog({id,title='Foto',src,alt}) {return dialog({id,title,content:photoPreview({src,alt,large:true})});}


function recurrenceSummary(rule) {
  if(rule.kind==='once')return 'Einmalig';
  const n=rule.interval||1,days=['Mo','Di','Mi','Do','Fr','Sa','So'];
  if(rule.kind==='daily')return n===1?'Täglich':`Alle ${n} Tage`;
  if(rule.kind==='weekly')return (n===1?'Jede Woche':`Alle ${n} Wochen`)+' · '+(rule.weekdays||[]).map(i=>days[i]).join(', ');
  if(rule.kind==='yearly')return (n===1?'Jährlich':`Alle ${n} Jahre`)+' · '+(rule.start||'').slice(5);
  const prefix=n===1?'Monatlich':`Alle ${n} Monate`;
  return rule.kind==='monthly_date'?prefix+' · am '+Number((rule.start||'').slice(8))+'. Tag':prefix+' · '+(rule.nth===-1?'Letzter':rule.nth+'.')+' '+(rule.weekdays||[]).map(i=>days[i]).join(', ');
}

async function readJSONFile(file,{maxBytes=2*1024*1024}={}) {
  if(!file||typeof file.text!=='function')throw new TypeError('Bitte eine Sicherungsdatei auswählen.');
  if(file.size>maxBytes)throw new Error('Datei zu groß.');
  try{return JSON.parse(await file.text());}catch{throw new Error('Die Datei enthält kein gültiges JSON.');}
}
function downloadJSON(value,{filename='sicherung.json',document:doc=globalThis.document}={}) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'})),a=doc.createElement('a');
  a.href=url;a.download=filename;doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),0);
}
async function compressPhoto(file) {
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Bitte ein JPG-, PNG- oder WebP-Foto wählen.');
  if(file.size>20*1024*1024)throw new Error('Bitte ein Foto bis 20 MB wählen.');
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('Das Foto konnte nicht gelesen werden.'));img.src=url;});
    if(!img.naturalWidth||!img.naturalHeight)throw new Error('Das Foto hat keine gültige Größe.');
    const factor=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.naturalWidth*factor));canvas.height=Math.max(1,Math.round(img.naturalHeight*factor));
    const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Bildverarbeitung nicht verfügbar.');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    for(const quality of [.85,.7,.55,.4]){const data=canvas.toDataURL('image/jpeg',quality);if(data.length<950000)return data;}
    throw new Error('Das Foto ist zu groß. Bitte ein kleineres Bild wählen.');
  }finally{URL.revokeObjectURL(url);}
}

/** UI event delegation only: no network, HA services, persistence or business decisions. */
function bindObjects(root,onAction) {
  let disposed=false;const initialized=new WeakSet(),photoTokens=new WeakMap();
  const emit=(control,event,value,extra={})=>{if(!disposed&&control.dataset.controlAction)onAction({action:control.dataset.controlAction,data:{...control.dataset},value,element:control,originalEvent:event,...extra});};
  const closeCombo=box=>{box.querySelector('[role=listbox]').hidden=true;const input=box.querySelector('input');input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');box.querySelectorAll('.active').forEach(el=>el.classList.remove('active'));};
  const options=box=>[...box.querySelectorAll('[data-ui-option]')].filter(el=>!el.hidden&&!el.disabled);
  const filterCombo=box=>{
    const input=box.querySelector('input'),q=input.value.trim().toLocaleLowerCase();
    box.querySelectorAll('[data-ui-option]').forEach(el=>{el.hidden=!el.textContent.toLocaleLowerCase().includes(q);el.classList.remove('active');});
    box.querySelector('.fui-options-empty').hidden=Boolean(options(box).length);
    input.removeAttribute('aria-activedescendant');
  };
  const openCombo=box=>{if(box.querySelector('input').disabled)return;filterCombo(box);box.querySelector('[role=listbox]').hidden=false;box.querySelector('input').setAttribute('aria-expanded','true');};
  const choose=(box,option,event)=>{
    if(option.disabled)return;const input=box.querySelector('input');input.value=option.dataset.label;box.dataset.selected=option.dataset.value;
    box.querySelectorAll('[data-ui-option]').forEach(el=>el.setAttribute('aria-selected',String(el===option)));
    input.focus();closeCombo(box);emit(box,event,option.dataset.value,{label:option.dataset.label});
  };
  const updateMulti=control=>{
    const q=(control.querySelector('input[type=search]')?.value||'').trim().toLocaleLowerCase();
    for(const group of control.querySelectorAll('[data-selection-group]')){
      let rows=[...group.querySelectorAll('[data-selection-row]')];
      rows.forEach(el=>el.hidden=!el.dataset.search.includes(q));
      if(control.dataset.selectedFirst==='true'){rows.sort((a,b)=>Number(b.querySelector('input').checked)-Number(a.querySelector('input').checked));rows.forEach(el=>group.append(el));}
      group.hidden=rows.every(el=>el.hidden);
    }
    control.querySelector('.fui-selection-empty').hidden=Boolean(control.querySelector('[data-selection-row]:not([hidden])'));
    control.querySelector('[data-selection-count]').textContent=control.querySelectorAll('input[type=checkbox]:checked').length+' ausgewählt';
  };
  const selection=control=>[...control.querySelectorAll('input[type=checkbox]:checked')].map(el=>control.dataset.valueType==='number'?Number(el.value):el.value);
  const updateRange=control=>{
    const input=control.querySelector('input'),keep=control.dataset.keep==='true',n=control.dataset.reverse==='true'?Number(input.max)+Number(input.min)-Number(input.value):Number(input.value),text=keep?control.dataset.keepLabel:n+(control.dataset.unit?' '+control.dataset.unit:'');
    control.querySelector('output').textContent=text;input.setAttribute('aria-valuetext',text);input.style.setProperty('--range-percent',((input.value-input.min)/(input.max-input.min)*100)+'%');
    const button=control.querySelector('[data-ui-keep]');button?.classList.toggle('selected',keep);button?.setAttribute('aria-pressed',String(keep));return keep?null:n;
  };
  const updateRecurrence=control=>{
    const get=name=>control.querySelector(`[name="${name}"]`),repeating=get('repeating'),alternate=get('alternating'),globalDisabled=control.hasAttribute('disabled');
    if(alternate?.checked)repeating.checked=true;
    const unit=get('unit').value,kind=!repeating.checked?'once':unit==='day'?'daily':unit==='year'?'yearly':unit==='month'?(get('month_mode').value==='nth'?'monthly_nth':'monthly_date'):'weekly';
    const start=get('start').value,end=get('end');end.min=start;end.closest('label').hidden=!repeating.checked;end.disabled=globalDisabled||!repeating.checked;
    control.querySelector('.recurrence-controls').hidden=!repeating.checked;
    control.querySelector('[data-month-mode]').hidden=unit!=='month';control.querySelector('[data-nth]').hidden=kind!=='monthly_nth';
    const days=control.querySelector('[data-ui-checks]');days.hidden=!['weekly','monthly_nth'].includes(kind);
    const first=control.querySelector('[data-first-person]');if(first)first.hidden=!alternate?.checked;
    control.querySelectorAll('.recurrence-controls input,.recurrence-controls select').forEach(el=>{el.disabled=globalDisabled||!repeating.checked||Boolean(el.closest('[hidden]'));});
    const rule={kind,interval:kind==='once'?1:Number(get('interval').value),start,end:kind==='once'?'':end.value,weekdays:[...days.querySelectorAll('input:checked')].map(el=>Number(el.value)),nth:Number(get('nth').value),alternating:Boolean(alternate?.checked),first_person:get('first_person')?.value||''};
    const dayRequired=['weekly','monthly_nth'].includes(kind);const dayInput=days.querySelector('input');dayInput?.setCustomValidity(dayRequired&&!rule.weekdays.length?'Bitte mindestens einen Wochentag auswählen.':'');
    const valid=Boolean(start)&&Number.isInteger(rule.interval)&&rule.interval>=1&&rule.interval<=365&&(!rule.end||rule.end>=start)&&(!dayRequired||rule.weekdays.length>0);
    let text=valid?recurrenceSummary(rule):'Bitte Datum, Wiederholungsabstand und Wochentage prüfen.';
    if(rule.alternating)text+=' · Abwechselnd, Beginn: '+rule.first_person;
    if(kind==='monthly_date'&&Number(start.slice(8))>28)text+=' · Monate ohne diesen Tag werden übersprungen.';
    if(kind==='yearly'&&start.slice(5)==='02-29')text+=' · Jahre ohne den 29. Februar werden übersprungen.';
    control.querySelector('.recurrence-hint').textContent=text;return {rule,valid};
  };
  const init=()=>{
    for(const el of root.querySelectorAll('[data-ui-multi],[data-ui-recurrence],[data-ui-range]')){
      if(initialized.has(el))continue;initialized.add(el);
      if(el.hasAttribute('data-ui-multi'))updateMulti(el);
      if(el.hasAttribute('data-ui-recurrence'))updateRecurrence(el);
      if(el.hasAttribute('data-ui-range'))updateRange(el);
    }
  };
  const click=event=>{
    const target=event.target.closest?.('button'),combo=event.target.closest?.('[data-ui-combobox]');
    if(target?.disabled)return;
    if(target?.hasAttribute('data-ui-combo-toggle')){const open=combo.querySelector('input').getAttribute('aria-expanded')==='true';combo.querySelector('input').focus();if(open)closeCombo(combo);else openCombo(combo);return;}
    if(target?.hasAttribute('data-ui-option')){choose(combo,target,event);return;}
    if(target?.hasAttribute('data-ui-preset')){const box=target.closest('.fui-number'),input=box.querySelector('input');input.value=target.dataset.uiPreset;input.focus();emit(box,event,input.valueAsNumber,{valid:input.checkValidity()});return;}
    if(target?.hasAttribute('data-ui-keep')){const control=target.closest('[data-ui-range]');control.dataset.keep='true';updateRange(control);emit(control,event,null);return;}
    if(target?.hasAttribute('data-ui-select-all')||target?.hasAttribute('data-ui-select-none')){
      const control=target.closest('[data-ui-multi]'),checked=target.hasAttribute('data-ui-select-all');
      control.querySelectorAll('input[type=checkbox]').forEach(el=>{if(!el.disabled&&(!checked||!el.closest('[data-selection-row]').hidden))el.checked=checked;});updateMulti(control);emit(control,event,selection(control));return;
    }
    if(target?.hasAttribute('data-ui-fold-all')){
      const scope=root.getElementById(target.dataset.scope);scope?.querySelectorAll('[data-ui="collapse"]').forEach(el=>{const expanded=target.dataset.uiFoldAll==='true';el.setAttribute('aria-expanded',String(expanded));el.querySelector('.chevron')?.classList.toggle('expanded',expanded);const body=root.getElementById(el.getAttribute('aria-controls'));if(body)body.hidden=!expanded;});return;
    }
    if(target?.hasAttribute('data-ui-cancel-action')){target.closest('dialog')?.close();onAction({action:target.dataset.uiCancelAction,data:{},value:false,element:target,originalEvent:event});return;}
    if(target?.hasAttribute('data-ui-import')){target.closest('[data-ui-backup]').querySelector('input[type=file]').click();return;}
    if(target?.hasAttribute('data-ui-photo-choose')){target.closest('[data-ui-photo]').querySelector('input[type=file]').click();return;}
    if(target?.hasAttribute('data-ui-photo-remove')){const control=target.closest('[data-ui-photo]');photoTokens.set(control,{});control.querySelector('[data-photo-preview]').replaceChildren();control.querySelector('[data-photo-status]').textContent='Foto wird entfernt.';control.querySelector('[data-photo-error]').replaceChildren();target.hidden=true;control.querySelector('input').value='';emit(control,event,null);return;}
    const day=event.target.closest?.('[data-ui-calendar-day]');
    if(day&&!event.target.closest('button,a,input,select,textarea'))emit(day,event,day.dataset.uiCalendarDay,{date:day.dataset.uiCalendarDay});
  };
  const input=event=>{
    const el=event.target,recurrence=el.closest?.('[data-ui-recurrence]');
    if(recurrence){if(el.name==='repeating'&&!el.checked){const alternate=recurrence.querySelector('[name=alternating]');if(alternate)alternate.checked=false;}const {rule,valid}=updateRecurrence(recurrence);emit(recurrence,event,rule,{valid});return;}
    const combo=el.closest?.('[data-ui-combobox]');if(combo&&el.matches('input')){combo.dataset.selected='';combo.querySelectorAll('[data-ui-option]').forEach(o=>o.setAttribute('aria-selected','false'));openCombo(combo);return;}
    const multi=el.closest?.('[data-ui-multi]');if(multi&&el.type==='search'){updateMulti(multi);return;}
    const range=el.closest?.('[data-ui-range]');if(range){range.dataset.keep='false';emit(range,event,updateRange(range),{phase:'input'});return;}
    const number=el.closest?.('.fui-number');if(number)emit(number,event,el.valueAsNumber,{valid:el.checkValidity()});
    const season=el.closest?.('[data-ui-season]');if(season&&el.type!=='checkbox'){el.setCustomValidity(parseMonthDay(el.value)?'':'Bitte ein gültiges Datum als TT.MM. eingeben.');}
  };
  const change=async event=>{
    const el=event.target,recurrence=el.closest?.('[data-ui-recurrence]');
    if(recurrence){if(el.name==='repeating'&&!el.checked){const alternate=recurrence.querySelector('[name=alternating]');if(alternate)alternate.checked=false;}const {rule,valid}=updateRecurrence(recurrence);emit(recurrence,event,rule,{valid});return;}
    const multi=el.closest?.('[data-ui-multi]');if(multi&&el.type==='checkbox'){updateMulti(multi);emit(multi,event,selection(multi));return;}
    const checks=el.closest?.('[data-ui-checks]');if(checks){emit(checks,event,selection(checks));return;}
    const completion=el.closest?.('[data-ui-completion]');if(completion){emit(completion,event,el.checked,{checked:el.checked});return;}
    const range=el.closest?.('[data-ui-range]');if(range){range.dataset.keep='false';emit(range,event,updateRange(range),{phase:'change'});return;}
    const window=el.closest?.('[data-ui-time-window]');if(window){const start=window.querySelector('[name=start]'),end=window.querySelector('[name=end]');emit(window,event,{start:start.value,end:end.value},{valid:start.checkValidity()&&end.checkValidity()});return;}
    const dates=el.closest?.('[data-ui-date-range]');if(dates){const start=dates.querySelector('[name=start]'),end=dates.querySelector('[name=end]');end.min=start.value;emit(dates,event,{start:start.value,end:end.value},{valid:start.checkValidity()&&end.checkValidity()});return;}
    const season=el.closest?.('[data-ui-season]');if(season){const enabled=season.querySelector('[data-season-enabled]').checked;season.querySelector('.season-dates').hidden=!enabled;const fields=[...season.querySelectorAll('input:not([type=checkbox])')];fields.forEach(f=>{f.disabled=!enabled;f.setCustomValidity(enabled&&!parseMonthDay(f.value)?'Bitte ein gültiges Datum als TT.MM. eingeben.':'');});emit(season,event,{enabled,start:parseMonthDay(fields[0].value),end:parseMonthDay(fields[1].value)},{valid:!enabled||fields.every(f=>f.checkValidity())});return;}
    const backup=el.closest?.('[data-ui-backup]');if(backup&&el.type==='file'&&el.files?.[0]){
      const file=el.files[0],box=backup.querySelector('[data-backup-feedback]');box.textContent='Datei wird gelesen …';
      try{const value=await readJSONFile(file,{maxBytes:Number(backup.dataset.maxBytes)});if(disposed||!backup.isConnected)return;box.replaceChildren();emit(backup,event,value,{file});}catch(error){if(!disposed&&backup.isConnected)box.innerHTML=feedback(error.message,{kind:'error'});}el.value='';return;
    }
    const photo=el.closest?.('[data-ui-photo]');if(photo&&el.type==='file'&&el.files?.[0]){
      const token={};photoTokens.set(photo,token);const controls=[...photo.querySelectorAll('button,input')].filter(n=>!n.disabled);controls.forEach(n=>n.disabled=true);const status=photo.querySelector('[data-photo-status]'),error=photo.querySelector('[data-photo-error]');error.replaceChildren();status.textContent='Foto wird aufbereitet …';
      try{const src=await compressPhoto(el.files[0]);if(disposed||!photo.isConnected||photoTokens.get(photo)!==token)return;photo.querySelector('[data-photo-preview]').innerHTML=photoPreview({src});photo.querySelector('[data-ui-photo-remove]').hidden=false;status.textContent='Foto bereit.';emit(photo,event,src);}catch(err){if(!disposed&&photo.isConnected&&photoTokens.get(photo)===token){status.textContent='Bitte ein anderes Foto wählen.';error.innerHTML=feedback(err.message,{kind:'error'});}}finally{controls.forEach(n=>n.disabled=false);el.value='';}return;
    }
  };
  const colour=(control,x,y,event)=>{
    const radius=Math.hypot(x,y);if(radius>1){x/=radius;y/=radius;}
    const rgb=hsvToRGB((Math.atan2(x,-y)*180/Math.PI+360)%360,Math.min(1,radius)),hex='#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join('');control.dataset.rgb=rgb.join(',');
    Object.assign(control.querySelector('.colour-marker').style,{left:(50+x*50)+'%',top:(50+y*50)+'%',background:hex});control.querySelector('[data-colour-swatch]').style.background=hex;control.querySelector('output').textContent=hex.toUpperCase();emit(control,event,rgb,{hex});
  };
  const pointer=event=>{
    const wheel=event.target.closest?.('.colour-wheel');if(!wheel||wheel.getAttribute('aria-disabled')==='true'||event.isPrimary===false)return;
    if(event.type==='pointermove'&&!wheel.hasPointerCapture(event.pointerId))return;
    if(event.type==='pointerdown'){if(event.button!==0)return;wheel.setPointerCapture(event.pointerId);wheel.focus();}
    const r=wheel.getBoundingClientRect();if(!r.width)return;event.preventDefault();colour(wheel.closest('[data-ui-colour]'),(event.clientX-r.left-r.width/2)/(r.width/2),(event.clientY-r.top-r.height/2)/(r.height/2),event);
  };
  const keydown=event=>{
    const el=event.target,combo=el.closest?.('[data-ui-combobox]');
    if(combo&&el.matches('input')){
      if(event.key==='Tab'){closeCombo(combo);return;}
      if(event.key==='Escape'&&el.getAttribute('aria-expanded')==='true'){event.preventDefault();event.stopPropagation();closeCombo(combo);return;}
      if(['ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();if(el.getAttribute('aria-expanded')!=='true')openCombo(combo);const list=options(combo),index=list.findIndex(n=>n.classList.contains('active')),next=event.key==='ArrowDown'?Math.min(index+1,list.length-1):Math.max(index-1,0);list.forEach(n=>n.classList.remove('active'));if(list[next]){list[next].classList.add('active');el.setAttribute('aria-activedescendant',list[next].id);list[next].scrollIntoView({block:'nearest'});}return;}
      if(event.key==='Enter'&&el.getAttribute('aria-expanded')==='true'){event.preventDefault();const list=options(combo),selected=list.find(n=>n.classList.contains('active'))||(list.length===1?list[0]:null);if(selected)choose(combo,selected,event);return;}
    }
    const wheel=el.closest?.('.colour-wheel');if(wheel&&wheel.getAttribute('aria-disabled')!=='true'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)){
      event.preventDefault();const control=wheel.closest('[data-ui-colour]'),{h,s}=rgbToHSV(control.dataset.rgb.split(',').map(Number)),a=h*Math.PI/180,step=event.shiftKey?.1:.02;let x=Math.sin(a)*s,y=-Math.cos(a)*s;
      if(event.key==='Home'){x=0;y=0;}else if(event.key==='End'){x=Math.sin(a);y=-Math.cos(a);}else if(event.key==='ArrowLeft')x-=step;else if(event.key==='ArrowRight')x+=step;else if(event.key==='ArrowUp')y-=step;else y+=step;
      colour(control,x,y,event);
    }
  };
  const focusin=event=>{const box=event.target.closest?.('[data-ui-combobox]');if(box&&event.target.matches('input'))openCombo(box);};
  const outside=event=>{root.querySelectorAll('[data-ui-combobox]').forEach(box=>{if(!box.contains(event.target))closeCombo(box);});};
  const focusout=event=>{const box=event.target.closest?.('[data-ui-combobox]');if(box&&event.relatedTarget&&!box.contains(event.relatedTarget))closeCombo(box);};
  const listeners={click,input,change,keydown,focusin,focusout,pointerdown:pointer,pointermove:pointer};
  for(const [type,fn] of Object.entries(listeners))root.addEventListener(type,fn);
  root.addEventListener('pointerdown',outside);const observer=new MutationObserver(init);observer.observe(root,{childList:true,subtree:true});init();
  return ()=>{disposed=true;observer.disconnect();for(const [type,fn] of Object.entries(listeners))root.removeEventListener(type,fn);root.removeEventListener('pointerdown',outside);};
}

/** Source: Essensplaner horizontal swipe, Gartenarbeit top-of-page pull. Opt-in per surface. */
function bindGestures(element,{onSwipeLeft,onSwipeRight,onPullDown,canPull=()=>!element.getRootNode().querySelector?.('dialog[open]')&&(element.ownerDocument.defaultView.scrollY<=0),swipeThreshold=60,pullThreshold=85}={}) {
  let start=null;
  const touchstart=event=>{const target=event.target;start=event.touches.length===1&&!target.closest?.('input,select,textarea,button,a,.colour-wheel')?[event.touches[0].clientX,event.touches[0].clientY,canPull()]:null;};
  const cancel=()=>{start=null;};
  const touchend=event=>{if(!start||!event.changedTouches.length)return;const [x,y,pull]=start;start=null;const dx=event.changedTouches[0].clientX-x,dy=event.changedTouches[0].clientY-y;if(Math.abs(dx)>swipeThreshold&&Math.abs(dx)>Math.abs(dy)*1.2)(dx<0?onSwipeLeft:onSwipeRight)?.();else if(pull&&dy>pullThreshold&&dy>Math.abs(dx)*1.2)onPullDown?.();};
  element.addEventListener('touchstart',touchstart,{passive:true});element.addEventListener('touchend',touchend,{passive:true});element.addEventListener('touchcancel',cancel,{passive:true});
  return ()=>{cancel();element.removeEventListener('touchstart',touchstart);element.removeEventListener('touchend',touchend);element.removeEventListener('touchcancel',cancel);};
}


/** Presentation only. Authorization, account and speaker selection remain in the application. */
function musicActionButton({label,action,icon:mediaIcon,disabled=false,data={},pressed}) {
  let markup=iconButton({label,action,icon:'media-'+mediaIcon,disabled,data});
  if(pressed!==undefined)markup=markup.replace('<button ',`<button aria-pressed="${Boolean(pressed)}" `);
  if(mediaIcon==='star'&&pressed===false)markup=markup.replace('ui-icon filled','ui-icon');
  return markup;
}
function musicArtwork({src='',kind='music'}={}) {
  let safe='';try{const url=new URL(src,'https://home-assistant.local');if(src&&['http:','https:'].includes(url.protocol)&&!url.username&&!url.password)safe=src;}catch{}
  return `<span class="fui-music-artwork" aria-hidden="true">${icon(kind==='radio'?'media-radio':'media-music')}${safe?`<img src="${escapeHtml(safe)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}</span>`;
}
function musicPlayerHeader({title='',description='',speaker='',speakerSelect=null,artwork='',radio=false,hideSpeaker=false,settingsAction='player-settings',disabled=false}) {
  const choice=hideSpeaker?'<span aria-hidden="true"></span>':speakerSelect?`<div class="fui-player-speaker${speakerSelect.compact?' fui-player-speaker-compact':''}">${selectField({id:speakerSelect.id,label:'Box',hideLabel:true,value:speakerSelect.value,options:speakerSelect.options,disabled:disabled||speakerSelect.disabled}).replace('<select ', '<select aria-label="Box" ')}</div>`:`<span class="fui-player-name" aria-label="Box">${escapeHtml(speaker)}</span>`;
  const settings=iconButton({label:'Einstellungen',icon:'settings',action:settingsAction,disabled}).replace('class="edit-button"','class="edit-button fui-player-settings"');
  return `<div class="fui-player-toolbar">${choice}${settings}</div><div class="fui-player-heading">${musicArtwork({src:artwork,kind:radio?'radio':'music'})}<div><h3>${escapeHtml(title)}</h3><small>${escapeHtml(description)}</small></div></div>`;
}
function musicTransport({controls=[]}={}) {
  if(!controls.length)return '';
  return `<div class="fui-music-transport" aria-label="Wiedergabe">${controls.map(control=>{let markup=musicActionButton(control);if(control.action==='play-pause')markup=markup.replace('class="edit-button"','class="edit-button fui-music-play"');return markup;}).join('')}</div>`;
}
function musicFavoriteTile({label,action='play-favorite',data={},artwork='',kind='music',disabled=false}) {
  return button({label,action,data,disabled}).replace('class=""','class="fui-music-favorite"').replace('<button ',`<button aria-label="${escapeHtml(label+' abspielen')}" title="${escapeHtml(label)}" `).replace(`<span>${escapeHtml(label)}</span>`,musicArtwork({src:artwork,kind}));
}

return {UI_VERSION,UI_CSS,ICON_NAMES,icon,MUSIC_PLAYER_CSS,escapeHtml,button,programAddButton,programOrderButtons,iconButton,navigation,toggle,filterButton,section,row,field,selectField,dialog,notice,versionInfo,bindUI,textareaField,numberControl,checkboxGroup,weekdayPicker,combobox,multiSelect,rangeControl,whiteTemperatureControl,parseColour,rgbToHSV,hsvToRGB,colourPicker,timeWindow,parseMonthDay,seasonPicker,dateRange,recurrenceEditor,programGroup,programRow,actionRow,actionEditor,foldControls,sensorOverview,statusBadge,counter,accountTile,accountTiles,historyList,groupedHistory,statisticsTable,dateNavigation,dateKey,calendarDates,weekCalendar,completionRow,dayAgenda,languagePicker,backupControls,helpContent,panelHeader,feedback,formError,emptyState,loadingState,busyButton,confirmDialog,photoPreview,photoPicker,photoDialog,recurrenceSummary,readJSONFile,downloadJSON,compressPhoto,bindObjects,bindGestures,musicActionButton,musicArtwork,musicPlayerHeader,musicTransport,musicFavoriteTile};
})();
(()=>{
function observeFamilyAccess(host, application, changed) {
  const hass=host._hass,uid=hass?.user?.id;
  if(!uid||typeof hass.callWS!=='function')return;
  if(host._familyAccessUser!==uid){host._familyAccessUnsub?.();host._familyAccessUser=uid;host._familyAccessWatching=false;host._familyAccessEpoch=(host._familyAccessEpoch||0)+1;host._familyAccess=null;}
  if(host._familyAccessWatching||Date.now()<(host._familyAccessRetry||0))return;
  host._familyAccessWatching=true;
  const epoch=host._familyAccessEpoch;
  const accept=result=>{if(epoch!==host._familyAccessEpoch)return;host._familyAccess=result.permissions||{};changed?.();};
  const request=hass.connection?.subscribeMessage?hass.connection.subscribeMessage(accept,{type:'family_access/subscribe',application}):hass.callWS({type:'family_access/application_permissions',application}).then(accept);
  Promise.resolve(request).then(unsub=>{if(typeof unsub==='function'){if(epoch===host._familyAccessEpoch)host._familyAccessUnsub=unsub;else unsub();}}).catch(()=>{if(epoch===host._familyAccessEpoch){host._familyAccess={};host._familyAccessWatching=false;host._familyAccessRetry=Date.now()+10000;changed?.();}});
}
function releaseFamilyAccess(host){host._familyAccessUnsub?.();host._familyAccessUnsub=null;host._familyAccessWatching=false;host._familyAccessEpoch=(host._familyAccessEpoch||0)+1;}

const {UI_CSS, icon, navigation, row, section, button, iconButton, filterButton, toggle, dialog, confirmDialog, field, selectField, rangeControl, multiSelect, whiteTemperatureControl, colourPicker, weekdayPicker, notice, loadingState, versionInfo, bindUI, escapeHtml} = WeckerManagerUI;

const CARD_VERSION='1.16.1';
const diagnosticsAdmin = user => Boolean(user&&(user.is_admin||user.is_owner));
const failureDescription = item => [item.action,item.playback?.source,item.playback?.title,item.playback?.stage,item.error_type==='MediaNotFoundError'?'Music Assistant hat die gewählte Weckmusik nicht gefunden. Bitte die Weckmusik in dieser Weckerkarte neu auswählen und testen.':item.message,item.error_type,item.entity_id].filter(Boolean).join(' · ');

const executionError = (data,timeZone,admin=false,busy=false) => {
  if(!admin||!data?.error)return '';
  const acknowledge=button({label:'Meldung quittieren',icon:'success',action:'ack-error',disabled:busy||!data.error_token});
  const report=data.execution_error;
  if(!report||report.summary!==data.error||!Array.isArray(report.failures))return notice(data.error,{error:true})+acknowledge;
  const when=new Date(report.at);
  const context=[report.day_name,report.phase?.startsWith('signal-')?'Lichtsignal':report.phase==='sunrise'?'Sonnenaufgang':'Wecken',Number.isFinite(when.getTime())?when.toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short',...(timeZone?{timeZone}:{})}):''].filter(Boolean).join(' · ');
  return notice(data.error,{error:true})+section({id:'wake-error-details',title:'Fehlerdetails',expanded:true,content:notice(context)+report.failures.map(item=>row({title:item.name||item.entity_id,description:failureDescription(item)})).join('')})+acknowledge;
};

const defaultDays = (calendar='') => [
  {id:'schultag',name:'Schultag',icon:'mdi:school',weekdays:[0,1,2,3,4],music_mode:'always',confirm_disable:true,calendar_entity:calendar},
  {id:'wochenende',name:'Wochenende',icon:'mdi:weather-sunny',weekdays:[5,6],music_mode:'switchable',confirm_disable:false,calendar_entity:''},
  {id:'ferien',name:'Ferien / schulfrei',icon:'mdi:palm-tree',weekdays:[0,1,2,3,4],music_mode:'switchable',confirm_disable:false,calendar_entity:calendar}
];
const DAY_SYMBOLS = [{value:'mdi:school',label:'Schule'},{value:'mdi:weather-sunny',label:'Sonne'},{value:'mdi:palm-tree',label:'Palme'},{value:'mdi:briefcase',label:'Arbeit'},{value:'mdi:home',label:'Zuhause'},{value:'mdi:calendar',label:'Kalender'},{value:'mdi:coffee',label:'Kaffee'},{value:'mdi:alarm',label:'Wecker'}];
const weekdayText = days => days.map(n=>['Mo','Di','Mi','Do','Fr','Sa','So'][n]).join(', ');
const calendarMode = day => day.calendar_mode||(day.id==='schultag'?'no_event':'event');
const calendarText = day => calendarMode(day)==='no_event'?'an freien Kalendertagen':'an gebuchten Kalendertagen';
const dayTitle = day => day.display_name||day.name;
const usageNames = uses => uses.map(use=>use.owner&&!String(use.name).toLocaleLowerCase().includes(use.owner.toLocaleLowerCase())?use.name+' ('+use.owner+')':use.name).join(', ');
const usageText = day => (list(day.used_by).length?'Verwendet in: '+usageNames(day.used_by):day.uses?'Auf '+day.uses+' Karte'+(day.uses===1?'':'n')+' verwendet':'Keine Dashboardkarte')+(list(day.unassigned).length?' · Weiterhin gespeicherte Wecker ohne Dashboardkarte: '+usageNames(day.unassigned):'');
const dayName = day => String(day.name||'').trim().toLocaleLowerCase();
const dayRule = day => JSON.stringify([dayName(day),dayTitle(day),day.icon,[...day.weekdays].sort(),day.calendar_entity||'',day.calendar_entity?calendarMode(day):'no_event']);
const existingDay = (days,day) => days.find(d=>day.template_id&&d.template_id===day.template_id)||days.find(d=>dayRule(d)===dayRule(day))||days.find(d=>dayName(d)===dayName(day));
const sunriseMinutes = (settings,kind,config={}) => Number(settings.types?.[kind]?.sunrise_minutes??(kind==='schultag'?(settings.sunrise_minutes??config.sunrise_minutes??0):0));
const wakeRow = (symbol,options,kind='',sunrise=0) => {
  let content=row(options);
  if(sunrise>0){
    const label=`Sonnenaufgang aktiviert · ${sunrise} Minute${sunrise===1?'':'n'} vor der Weckzeit`;
    content=content.replace('</strong>',`<span class="wake-sunrise" role="img" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" data-sunrise-minutes="${sunrise}">${icon('sunrise')}</span></strong>`);
  }
  return `<div class="wake-row"><span class="wake-symbol${kind?' wake-day-symbol':''}"${kind?` data-wake-kind="${escapeHtml(kind)}" role="img"`:' aria-hidden="true"'}><ha-icon icon="${escapeHtml(symbol)}"></ha-icon></span>${content}</div>`;
};
const displayTime = time => time.replace(/^0/,'');
const WAKE_ID = /^[a-z0-9][a-z0-9_]{0,63}$/;
const copy = value => JSON.parse(JSON.stringify(value));
const list = value => Array.isArray(value)?value:[];
const freshId = () => 'wake_'+(globalThis.crypto?.randomUUID?.().replaceAll('-','')||Date.now().toString(36)+Math.random().toString(36).slice(2));
const emptyConfig = () => ({type:'custom:wecker-manager-card',alarm_id:freshId(),card_id:freshId(),owner_id:'',speakers:[],covers:[],lights:[],calendar_entity:'',sunrise_minutes:0,days:[]});
const fixed = config => ({card_id:config.card_id,alarm_id:config.alarm_id,owner_id:config.owner_id||'',speakers:config.speakers||[],covers:config.covers||[],lights:config.lights||[],calendar_entity:config.calendar_entity||'',sunrise_minutes:config.sunrise_minutes||0,signal_script:config.signal_script||'',signal_day:config.signal_day||'',hue_scene:config.hue_scene||''});
const canonical = value => Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const same = (a,b) => JSON.stringify(canonical(fixed(a)))===JSON.stringify(canonical(fixed(b)));
const message = error => String(error?.message||error?.code||error);

/** Native scroll snapping supplies touch inertia; keyboard and pointer share one value. */
class MusicManagerTimeWheel extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._value='06:00';this._timers=[];}
  set value(value){if(/^([01]\d|2[0-3]):[0-5]\d$/.test(value)){this._value=value;if(this.isConnected)this._render();}}
  get value(){
    const wheels=[...this.shadowRoot.querySelectorAll('[data-wheel]')];
    return wheels.length?wheels.map(w=>String(Math.max(0,Math.min(Number(w.dataset.max),Math.round(w.scrollTop/40)))).padStart(2,'0')).join(':'):this._value;
  }
  connectedCallback(){this._render();}
  disconnectedCallback(){releaseFamilyAccess(this);this._timers.forEach(clearTimeout);}
  _render(){
    this._timers.forEach(clearTimeout);this._timers=[];
    const values=this._value.split(':').map(Number);
    this.shadowRoot.innerHTML=`<style>${UI_CSS}
      .wheels{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;max-width:320px;margin:auto}
      .column{min-width:0;text-align:center}.wheel{height:200px;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain;padding-block:80px;scrollbar-width:none;position:relative;border:1px solid var(--divider-color,#ddd);border-radius:12px;touch-action:pan-y}
      .wheel::-webkit-scrollbar{display:none}.wheel-option{height:40px;display:grid;place-items:center;scroll-snap-align:center;cursor:pointer;color:var(--secondary-text-color,#727272)}
      .wheel-option[aria-selected="true"]{color:var(--primary-color,#03a9f4);background:color-mix(in srgb,var(--primary-color,#03a9f4) 12%,transparent)}
      .wheel:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}
    </style><div class="wheels" role="group" aria-label="Weckzeit einstellen">${['Stunden','Minuten'].map((label,i)=>`<div class="column"><label id="wheel-label-${i}">${label}</label><div class="wheel" tabindex="0" role="listbox" aria-labelledby="wheel-label-${i}" aria-activedescendant="wheel-${i}-${values[i]}" data-wheel="${i}" data-max="${i?59:23}">${Array.from({length:i?60:24},(_,n)=>`<div class="wheel-option" role="option" id="wheel-${i}-${n}" data-value="${n}" aria-selected="${n===values[i]}">${String(n).padStart(2,'0')}</div>`).join('')}</div></div>`).join('')}</div>`;
    for(const [i,wheel] of [...this.shadowRoot.querySelectorAll('[data-wheel]')].entries()){
      wheel.scrollTop=values[i]*40;
      const mark=()=>{const n=Math.max(0,Math.min(Number(wheel.dataset.max),Math.round(wheel.scrollTop/40)));for(const option of wheel.children)option.setAttribute('aria-selected',String(Number(option.dataset.value)===n));wheel.setAttribute('aria-activedescendant',`wheel-${i}-${n}`);};
      wheel.addEventListener('scroll',()=>{clearTimeout(this._timers[i]);this._timers[i]=setTimeout(mark,80);},{passive:true});
      wheel.addEventListener('click',event=>{const item=event.target.closest('[data-value]');if(item){wheel.scrollTop=Number(item.dataset.value)*40;mark();}});
      wheel.addEventListener('keydown',event=>{
        const current=Math.round(wheel.scrollTop/40),max=Number(wheel.dataset.max);
        const next={ArrowDown:(current+1)%(max+1),ArrowUp:(current+max)%(max+1),PageDown:Math.min(max,current+10),PageUp:Math.max(0,current-10),Home:0,End:max}[event.key];
        if(next!==undefined){event.preventDefault();wheel.scrollTop=next*40;mark();}
      });
    }
  }
}

class MusicManagerAlarmCard extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._epoch=0;this._error='';this._data=null;}
  static getStubConfig(){return emptyConfig();}
  static getConfigElement(){return document.createElement('wecker-manager-card-editor');}
  getCardSize(){const days=this._data?.days||(Array.isArray(this._config?.days)?this._config.days:defaultDays(this._config?.calendar_entity));return Math.ceil((100+days.reduce((height,day)=>height+130+(day.music_mode==='switchable'?48:0),0))/50);}
  getGridOptions(){return {columns:12,rows:'auto'};}
  setConfig(config){
    if(!WAKE_ID.test(config?.alarm_id||''))throw new Error('Bitte eine gültige Weckerkennung angeben.');
    if(!WAKE_ID.test(config?.card_id||''))throw new Error('Bitte die Karte über den visuellen Karteneditor neu anlegen (Kartenkennung fehlt).');
    this._config={...config,...fixed(config)};this._reset();this._ensure();this._load();
  }
  set hass(hass){
    const admin=diagnosticsAdmin(hass?.user),changed=this._hass?.user?.id!==hass?.user?.id||this._hass?.connection!==hass?.connection||this._diagnosticsAdmin!==admin;
    this._diagnosticsAdmin=admin;
    this._hass=hass;observeFamilyAccess(this,'wecker_manager',()=>{this._render?.();this._load?.(true);});if(changed){this._reset();this._ensure();this._load();}
    if(this._music)this._music.hass=hass;if(this._editor)this._editor.hass=hass;if(this._typeManager)this._typeManager.hass=hass;if(this._alarmManager)this._alarmManager.hass=hass;
    if(this._data?.exists)this._loadDay();
  }
  connectedCallback(){this._ensure();if(!this._unbind)this._unbind=bindUI(this.shadowRoot,event=>this._action(event));if(!this._settingsChange){this._settingsChange=event=>this._changeCardField(event);this.shadowRoot.addEventListener('change',this._settingsChange);}this._load();this._scheduleDay();}
  disconnectedCallback(){releaseFamilyAccess(this);clearTimeout(this._dayTimer);this._reset();this._unbind?.();this._unbind=null;this.shadowRoot.removeEventListener('change',this._settingsChange);this._settingsChange=null;}
  _reset(){this._epoch++;this._busy=false;this._loading=false;this._data=null;this._loaded=false;this._draft=null;this._draftPlayback=null;this._error='';this._disableTarget=null;this._dayInfo=null;this._dayKey=null;this._dayLoading=false;this._waitingMusic=false;this._music?.remove();this._music=null;this._editor?.remove();this._editor=null;this._typeManager?.remove();this._typeManager=null;this._alarmManager?.remove();this._alarmManager=null;this._unsubscribe?.();this._unsubscribe=null;this._subscribing=false;for(const d of this.shadowRoot.querySelectorAll('dialog[open]'))d.close();}
  _ensure(){
    if(!this._config||this._body)return;
    this.shadowRoot.innerHTML=`<style>${UI_CSS}
      :host{min-width:0}.wake-head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:start}#wake-music{min-width:0}
      .wake-type{min-width:0;border-top:1px solid var(--divider-color,#ddd)}.wake-row{display:grid;grid-template-columns:var(--fui-touch) minmax(0,1fr);gap:var(--fui-section-padding);align-items:center}
      .wake-symbol{display:grid;place-items:center;color:var(--primary-color,#03a9f4)}.wake-symbol ha-icon{display:block;width:var(--fui-icon);height:var(--fui-icon);--mdc-icon-size:var(--fui-icon)}
      .wake-day-symbol{color:var(--primary-color,#03a9f4)}.wake-type.active{background:color-mix(in srgb,var(--primary-color,#03a9f4) 14%,transparent);border-radius:8px}
      .wake-sunrise{display:inline-flex;vertical-align:middle;margin-inline-start:6px;color:var(--primary-color,#03a9f4);--fui-icon:18px}
      #wake-legend{border-top:1px solid var(--divider-color,#ddd);padding-top:var(--fui-section-padding)}
      .wake-row>.setting-row{min-width:0}
      .wake-presets{display:flex;justify-content:flex-start;gap:8px;flex-wrap:wrap;padding:var(--fui-row-padding) 0 var(--fui-section-padding)}.wake-presets .filter-button{flex:0 0 auto;margin:0}.wake-presets:empty{display:none}
      @media(max-width:360px){.wake-row{grid-template-columns:var(--fui-icon) minmax(0,1fr)}}
      .wake-settings{display:grid;gap:16px}.wake-preset-line{display:flex;align-items:center;gap:8px;min-width:0}.wake-preset-line>:first-child{flex:1}
      .wake-settings .toolbar{flex-wrap:wrap}.wake-wheel-content{min-width:0}#wake-time-dialog{max-width:min(380px,calc(100vw - 24px))}
      #wake-settings-dialog{width:min(480px,calc(100vw - 24px))}#wake-edit-dialog{width:min(620px,calc(100vw - 24px))}#wake-templates-dialog,#wake-alarms-dialog{width:min(560px,calc(100vw - 24px))}
    </style><ha-card aria-label="${escapeHtml(this._config.name||'Wecker')}"><main class="wake-content"><div id="wake-status" aria-live="polite"></div><div class="wake-head"><div id="wake-music"></div><div id="wake-header"></div></div><div id="wake-types"></div><p id="wake-legend" class="hint" hidden>Blau hinterlegt: aktiv in den nächsten 24 Stunden.</p></main></ha-card>
      ${dialog({id:'wake-settings-dialog',title:'Wecker-Einstellungen',content:'<div id="wake-settings-status"></div><div class="wake-settings" id="wake-settings"></div>',actions:button({label:'Abbrechen',action:'cancel-settings'})+button({label:'Speichern',action:'save-settings',variant:'primary'})})}
      ${dialog({id:'wake-time-dialog',title:'Weckzeit einstellen',content:'<div id="wake-time-status"></div><div class="wake-wheel-content" id="wake-wheel"></div>',actions:button({label:'Abbrechen',action:'cancel-time'})+button({label:'Übernehmen',action:'save-time',variant:'primary'})})}
      ${dialog({id:'wake-edit-dialog',title:'Wecker vollständig bearbeiten',content:'<div id="wake-edit-body"></div>'})}
      ${dialog({id:'wake-templates-dialog',title:'Tagestypen verwalten',content:'<div id="wake-templates-body"></div>'})}
      ${dialog({id:'wake-alarms-dialog',title:'Wecker verwalten',content:'<div id="wake-alarms-body"></div>'})}
      ${confirmDialog({id:'wake-confirm-dialog',title:'Wecker ausschalten?',message:'Willst du diesen Wecker wirklich ausschalten?',confirmLabel:'Ausschalten',confirmAction:'confirm-disable',danger:false})}`;
    this._body=this.shadowRoot.getElementById('wake-types');
    this._alarmsDialog=this.shadowRoot.getElementById('wake-alarms-dialog');this._alarmsDialog.addEventListener('close',()=>{if(!this._alarmsDialog.open){this._alarmManager?.remove();this._alarmManager=null;this._load(true);}});
    this._templatesDialog=this.shadowRoot.getElementById('wake-templates-dialog');this._templatesDialog.addEventListener('close',()=>{if(!this._templatesDialog.open){this._typeManager?.remove();this._typeManager=null;this._load(true);}});
    this._editDialog=this.shadowRoot.getElementById('wake-edit-dialog');this._editDialog.addEventListener('close',()=>{if(!this._editDialog.open){this._editor?.remove();this._editor=null;if(this._remoteDirty){this._remoteDirty=false;this._load(true);}}});
    this._settingsDialog=this.shadowRoot.getElementById('wake-settings-dialog');this._timeDialog=this.shadowRoot.getElementById('wake-time-dialog');this._confirmDialog=this.shadowRoot.getElementById('wake-confirm-dialog');const status=document.createElement('div');status.id='wake-confirm-status';this._confirmDialog.querySelector('.modal-body').prepend(status);this._confirmDialog.addEventListener('close',()=>{if(!this._confirmDialog.open)this._disableTarget=null;});
    this._settingsDialog.addEventListener('close',()=>{this._draft=null;this._draftPlayback=null;this.shadowRoot.querySelector('[data-action="settings"]')?.focus();if(this._remoteDirty){this._remoteDirty=false;this._load(true);}});
    this._timeDialog.addEventListener('close',()=>{this._timeTarget=null;if(this._remoteDirty&&!this._draft){this._remoteDirty=false;this._load(true);}});this._render();
  }
  _request(action,extra={}){return this._hass.callWS({type:'wecker_manager/card',action,alarm_id:this._config.alarm_id,card_id:this._config.card_id,...extra});}
  async _load(force=false){
    if(!this.isConnected||!this._hass?.user?.id||!this._config||this._loading||this._busy||this._loaded&&!force)return;
    const epoch=this._epoch;this._loading=true;this._error='';this._render();
    try{const data=await this._request('get');if(epoch!==this._epoch)return;this._accept(data);this._loaded=true;this._loadDay();await this._subscribe(epoch);}
    catch(error){if(epoch===this._epoch){this._error=message(error);if(['unauthorized','account_changed','binding_changed','card_missing','card_replaced'].includes(error?.code)){this._data=null;this._music?.remove();this._music=null;}}}
    finally{if(epoch===this._epoch){this._loading=false;this._render();}}
  }
  _accept(data){
    if(data.exists){if(!same(this._config,data.binding)){this._music?.remove();this._music=null;}this._config={...this._config,...copy(data.binding),...(data.name?{name:data.name}:{})};}
    this._data=data;this._dayKey=null;this._loadDay();
    if(data.exists&&!this._music&&!customElements.get('music-manager-alarm-row')){
      if(!this._waitingMusic){const epoch=this._epoch;this._waitingMusic=true;customElements.whenDefined('music-manager-alarm-row').then(()=>{this._waitingMusic=false;if(this.isConnected&&epoch===this._epoch&&this._data?.exists)this._accept(this._data);});}
      return;
    }
    if(data.exists&&!this._music){this._music=document.createElement('music-manager-alarm-row');this._music.setConfig({alarm_id:this._config.alarm_id,name:'Weckmusik'});this._music.hass=this._hass;this.shadowRoot.getElementById('wake-music').append(this._music);}
  }
  _scheduleDay(){clearTimeout(this._dayTimer);this._dayTimer=setTimeout(()=>{if(this.isConnected){this._loadDay();this._scheduleDay();}},60000);this._dayTimer?.unref?.();}
  async _loadDay(){
    if(!this.isConnected||!this._data?.exists||this._dayLoading)return;
    const calendars=this._days().filter(d=>d.calendar_entity).map(d=>{const state=this._hass?.states?.[d.calendar_entity];return [d.calendar_entity,state?.last_updated,state?.state];});
    const key=JSON.stringify([Math.floor(Date.now()/60000),this._data.revision,calendars]);if(key===this._dayKey)return;
    const epoch=this._epoch,revision=this._data.revision;this._dayKey=key;this._dayLoading=true;
    try{const data=await this._request('upcoming');if(epoch===this._epoch&&revision===this._data?.revision)this._dayInfo=data;}
    catch{if(epoch===this._epoch)this._dayInfo=null;}
    finally{if(epoch===this._epoch){this._dayLoading=false;this._renderDay();if(revision!==this._data?.revision){this._dayKey=null;this._loadDay();}}}
  }
  _renderDay(){if(this._body)for(const el of this._body.querySelectorAll('[data-wake-kind]')){const item=this._dayInfo?.types?.[el.dataset.wakeKind],active=Boolean(this._data?.settings.types[el.dataset.wakeKind]?.enabled&&item?.active);const group=el.closest('.wake-type,.status-line');group?.classList.toggle('active',active);el.dataset.nextActive=String(active);const label=active?'Weckt innerhalb der nächsten 24 Stunden'+(item.label?' · '+item.label:''):'Kein Wecken innerhalb der nächsten 24 Stunden';el.title=label;el.setAttribute('aria-label',label);}}
  async _subscribe(epoch){
    if(this._unsubscribe||this._subscribing||!this._hass.connection?.subscribeEvents)return;
    this._subscribing=true;
    try{const unsubscribe=await this._hass.connection.subscribeEvents(event=>{if(event.data?.alarm_id!==this._config.alarm_id)return;if(this._draft||this._timeDialog?.open||this._editDialog?.open||this._templatesDialog?.open||this._alarmsDialog?.open||this._busy||this._loading){this._remoteDirty=true;return;}this._load(true);},'wecker_manager_card_updated');if(epoch!==this._epoch)unsubscribe();else this._unsubscribe=unsubscribe;}
    catch{}finally{if(epoch===this._epoch)this._subscribing=false;}
  }
  _days(){return this._data?.days||defaultDays(this._config?.calendar_entity||'');}
  _render(){
    if(!this._body)return;
    if(this._familyAccess&&!this._familyAccess.use_own&&!this._hass?.user?.is_admin&&!this._hass?.user?.is_owner){
      for(const modal of this.shadowRoot.querySelectorAll('dialog[open]'))modal.close();
      for(const id of ['wake-header','wake-settings','wake-music'])this.shadowRoot.getElementById(id)?.replaceChildren();
      this._music=null;this._body.replaceChildren();this.shadowRoot.getElementById('wake-status').innerHTML=notice('Eigenen Wecker verwalten ist für deine Rolle nicht freigegeben.');return;
    }
    const busy=this._busy||this._loading||Boolean(this._familyAccess&&!this._familyAccess.use_own&&!this._hass?.user?.is_admin),ready=this._data?.exists;
    const settingsButton=iconButton({icon:'settings',label:'Wecker-Einstellungen',action:'settings',disabled:busy||!ready});
    this.shadowRoot.getElementById('wake-header').innerHTML=settingsButton;
    this.shadowRoot.getElementById('wake-status').innerHTML=(this._error?notice(this._error,{error:true})+button({label:'Erneut laden',action:'reload',disabled:busy}):'')+executionError(this._data,this._hass?.config?.time_zone,diagnosticsAdmin(this._hass?.user),this._busy||this._loading)+(this._loading&&!ready?loadingState('Wecker wird geladen …'):'')+(!ready&&this._data?.pending?notice('Einrichtung geprüft. Der Wecker wird nach dem Speichern der Dashboardkarte übernommen.'):!ready&&this._data?.can_create?notice('Öffne den Karteneditor und folge den Einrichtungsschritten.'): '')+(!ready&&this._data?.can_create&&(this._hass?.user?.is_admin||this._familyAccess?.manage)?button({label:'Wecker verwalten',action:'manage-alarms'}):'');
    this._body.innerHTML=ready?this._days().map(day=>{const kind=day.id,title=dayTitle(day);
      const settings=this._data.settings.types[kind];
      return `<section class="wake-type" aria-label="${escapeHtml(title)}">${wakeRow(day.icon,{title:`${title} · ${settings.enabled?'An':'Aus'}`,description:weekdayText(day.weekdays),trailing:button({label:settings.enabled?'Ausschalten':'Einschalten',action:'enabled',data:{kind},disabled:busy})},kind,sunriseMinutes(this._data.settings,kind,this._config))}${wakeRow('mdi:clock-outline',{title:'Uhrzeit',trailing:button({label:displayTime(settings.time),action:'time',data:{kind},disabled:busy})})}<div class="wake-presets" role="group" aria-label="${escapeHtml(title+' · Schnellzeiten')}">${settings.presets.map(time=>filterButton({label:time,action:'preset',selected:time===settings.time,data:{kind,time}}).replace('<button ',`<button${busy?' disabled':''} `)).join('')}</div>${day.music_mode==='switchable'?wakeRow('mdi:music-note',{title:'Mit Musik wecken',trailing:toggle({label:`Musik ${title}`,action:'music',checked:settings.music,iconOnly:true,disabled:busy,data:{kind}})}):''}</section>`;
    }).join(''):'';
    this._renderDay();
    this.shadowRoot.getElementById('wake-legend').hidden=!ready;
    for(const d of [this._settingsDialog,this._timeDialog,this._confirmDialog])for(const b of d.querySelectorAll('footer button'))b.disabled=busy;
  }
  _settings(){
    const d=this._draft;if(!d)return;
    this.shadowRoot.getElementById('wake-settings-status').innerHTML='';
    const available=this._data.sunrise_available??Boolean(this._config.lights.length);
    const playback=this._draftPlayback;
    const duration=selectField({id:'wake-playback-mode',label:'Weckdauer',value:playback.mode,options:[{value:'duration',label:'Feste Dauer'},{value:'track_end',label:'Wenn Titel endet'}]})+(playback.mode==='duration'?field({id:'wake-playback-minutes',label:'Dauer in Minuten',type:'number',value:String(playback.minutes),min:1,max:1440,step:1,required:true,hint:'Ist die Dauer länger als der Titel, wird er bis zum Ablauf wiederholt.'}):notice('Der gewählte Titel wird einmal vollständig abgespielt. Für Live-Radio eine feste Dauer wählen.'));
    this.shadowRoot.getElementById('wake-settings').innerHTML=rangeControl({id:'wake-volume',label:'Musiklautstärke für alle Boxen',value:d.volume,min:5,max:15,step:1,allowKeep:false,action:'volume'})+section({id:'wake-playback',title:'Weckmusik',content:duration+'<p class="hint">Gilt für alle Tagestypen und Boxen dieser Weckerkarte.</p>'})+this._days().map(day=>{
      const kind=day.id,item=d.types[kind],sunrise=sunriseMinutes(d,kind,this._config);
      const durations=[...new Set([0,5,10,15,20,30,sunrise])].sort((a,b)=>a-b);
      const light=selectField({id:kind==='schultag'?'wake-sunrise-setting':'wake-sunrise-'+kind,label:'Sonnenaufgang',value:String(sunrise),disabled:!available&&!sunrise,options:durations.map(n=>({value:String(n),label:n?`${n} Minuten vor der Weckzeit`:'Aus'})),hint:available?'Die zugeordneten dimmbaren Lichter werden bis zur Weckzeit aufgeblendet.':'Hierfür wird eine zugeordnete dimmbare Lampe benötigt.'}).replace('<select ',`<select data-wake-sunrise="${escapeHtml(kind)}" `);
      return section({id:`presets-${kind}`,title:dayTitle(day),content:light+(this._data.binding?.signal_script&&this._data.binding.signal_day===kind?'<p class="hint">Lichtsignale nach dem Schultagswecker. Leere Zeiten werden übersprungen.</p>'+[0,1,2].map(slot=>field({id:'signal-time-'+slot,type:'time',label:'Lichtsignal '+(slot+1),value:d.signal_times?.[slot]||''})).join(''):'')+`<div><p class="hint">Bis zu drei Schnellzeiten</p>${item.presets.map((time,slot)=>`<div class="wake-preset-line">${button({label:time,action:'preset-edit',data:{kind,slot}})}${iconButton({icon:'trash',label:`Schnellzeit ${time} entfernen`,action:'preset-remove',data:{kind,slot}})}</div>`).join('')}${item.presets.length<3?button({label:'Zeit hinzufügen',icon:'add',action:'preset-add',data:{kind}}):''}</div>`});
    }).join('')+((this._hass?.user?.is_admin||this._familyAccess?.manage)?button({label:'Gesamte Karte bearbeiten',icon:'edit',action:'edit-card'})+button({label:'Tagestypen verwalten',icon:'menu',action:'manage-templates'})+button({label:'Wecker verwalten',icon:'menu',action:'manage-alarms'}):'')+versionInfo({frontend:CARD_VERSION,backend:this._data.version,ui:'1.4.1',label:'Wecker'});
  }
  async _changeCardField(event){
    const element=event.target;
    if(this._draftPlayback&&element.id==='wake-playback-mode'){this._draftPlayback.mode=element.value;this._settings();return;}
    if(this._draftPlayback&&element.id==='wake-playback-minutes'){this._draftPlayback.minutes=Number(element.value);return;}
    if(this._draft&&element.id.startsWith('signal-time-')){
      this._draft.signal_times=[0,1,2].map(slot=>this.shadowRoot.getElementById('signal-time-'+slot).value).filter(Boolean);
      return;
    }
    if(element.dataset.wakeSunrise&&this._draft){const kind=element.dataset.wakeSunrise;this._draft.types[kind].sunrise_minutes=Number(element.value);if(kind==='schultag')this._draft.sunrise_minutes=Number(element.value);return;}
  }
  _openTime(kind,slot=null){
    this._timeTarget={kind,slot};const wheel=document.createElement('wecker-manager-time-wheel');wheel.value=slot===null?this._data.settings.types[kind].time:(this._draft.types[kind].presets[slot]||this._data.settings.types[kind].time);
    this.shadowRoot.getElementById('wake-time-status').innerHTML='';this._timeDialog.showModal();this.shadowRoot.getElementById('wake-wheel').replaceChildren(wheel);
  }
  _save(settings,extra={}){return this._persist('update',{settings,revision:this._data.revision,...extra});}
  _setEnabled(kind,enabled,confirmed=false){return this._persist('set_enabled',{kind,enabled,...(confirmed?{confirm_disable:[kind]}:{})});}
  async _persist(action,payload){
    const epoch=this._epoch;this._busy=true;this._error='';this._render();
    try{const result=await this._request(action,payload);if(epoch!==this._epoch)return false;this._accept(result);this._remoteDirty=false;return true;}
    catch(error){if(epoch===this._epoch){this._error=message(error);const id=this._timeDialog.open?'wake-time-status':this._settingsDialog.open?'wake-settings-status':this._confirmDialog.open?'wake-confirm-status':'wake-status';this.shadowRoot.getElementById(id).innerHTML=notice(this._error,{error:true})+(error?.code==='conflict'?button({label:'Neu laden und Änderungen verwerfen',action:'discard-reload'}):'');}return false;}
    finally{if(epoch===this._epoch){this._busy=false;this._render();}}
  }
  async _acknowledgeError(){
    if(this._busy||this._loading||!diagnosticsAdmin(this._hass?.user)||!this._data?.error_token)return;
    const epoch=this._epoch,token=this._data.error_token;let reload=false;
    this._busy=true;this._error='';this._render();
    try{const result=await this._request('acknowledge_error',{error_token:token});if(epoch===this._epoch)this._accept(result);}
    catch(error){if(epoch===this._epoch){this._error=message(error);reload=error?.code==='conflict';}}
    finally{if(epoch===this._epoch){this._busy=false;this._render();if(reload||this._remoteDirty){this._remoteDirty=false;await this._load(true);}}}
  }
  async _action({action,data,value,phase}){
    if(action==='volume'){if(this._draft)this._draft.volume=value;return;}
    if(this._busy||this._loading)return;
    if(action==='reload'){await this._load(true);return;}
    if(action==='ack-error'){await this._acknowledgeError();return;}
    if(action==='discard-reload'){for(const modal of [this._timeDialog,this._settingsDialog,this._confirmDialog])if(modal.open)modal.close();await this._load(true);return;}
    if(action==='manage-alarms'&&(this._hass?.user?.is_admin||this._familyAccess?.manage)){if(this._settingsDialog.open)this._settingsDialog.close();this._alarmManager=document.createElement('wecker-manager-alarm-manager');this._alarmManager.hass=this._hass;this.shadowRoot.getElementById('wake-alarms-body').replaceChildren(this._alarmManager);this._alarmsDialog.showModal();return;}
    if(!this._data?.exists)return;
    if(action==='settings'){this._draft={...copy(this._data.settings),sunrise_minutes:this._data.settings.sunrise_minutes??this._config.sunrise_minutes??0};this._draftPlayback=copy(this._data.playback||{mode:'duration',minutes:5});this._settings();this._settingsDialog.showModal();return;}
    if(action==='cancel-settings'){this._settingsDialog.close();return;}
    if(action==='manage-templates'&&(this._hass?.user?.is_admin||this._familyAccess?.manage)){this._settingsDialog.close();this._typeManager=document.createElement('wecker-manager-day-manager');this._typeManager.hass=this._hass;this.shadowRoot.getElementById('wake-templates-body').replaceChildren(this._typeManager);this._templatesDialog.showModal();return;}
    if(action==='edit-card'&&(this._hass?.user?.is_admin||this._familyAccess?.manage)){this._settingsDialog.close();const editor=document.createElement('wecker-manager-card-editor');editor.autoEdit=true;editor.directSave=true;editor.setConfig({...this._config,days:copy(this._days())});editor.hass=this._hass;editor.addEventListener('wecker-card-cancel',()=>this._editDialog.close());editor.addEventListener('wecker-card-saved',event=>{this._config={...event.detail.config};this._editDialog.close();this._load(true);});this._editor=editor;this.shadowRoot.getElementById('wake-edit-body').replaceChildren(editor);this._editDialog.showModal();return;}
    if(action==='save-settings'){if(!Number.isInteger(this._draftPlayback.minutes)||this._draftPlayback.minutes<1||this._draftPlayback.minutes>1440){this.shadowRoot.getElementById('wake-settings-status').innerHTML=notice('Bitte eine ganze Dauer von 1 bis 1440 Minuten angeben.',{error:true});return;}if(await this._save(copy(this._draft),{playback:copy(this._draftPlayback)}))this._settingsDialog.close();return;}
    if(action==='time'){this._openTime(data.kind);return;}
    if(action==='preset-edit'){this._openTime(data.kind,Number(data.slot));return;}
    if(action==='preset-add'){this._openTime(data.kind,this._draft.types[data.kind].presets.length);return;}
    if(action==='preset-remove'){this._draft.types[data.kind].presets.splice(Number(data.slot),1);this._settings();return;}
    if(action==='cancel-time'){this._timeDialog.close();return;}
    if(action==='save-time'){
      const target=this._timeTarget;if(!target)return;const time=this.shadowRoot.querySelector('wecker-manager-time-wheel').value;
      if(target.slot!==null){const presets=this._draft.types[target.kind].presets;if(presets.some((t,i)=>t===time&&i!==target.slot)){this.shadowRoot.getElementById('wake-time-status').innerHTML=notice('Diese Schnellzeit ist bereits vorhanden.',{error:true});return;}presets[target.slot]=time;this._timeDialog.close();this._settings();return;}
      const settings=copy(this._data.settings);settings.types[target.kind].time=time;if(await this._save(settings))this._timeDialog.close();return;
    }
    const settings=copy(this._data.settings);
    if(action==='confirm-disable'){
      const kind=this._disableTarget;if(!kind||!settings.types[kind])return;
      if(await this._setEnabled(kind,false,true))this._confirmDialog.close();return;
    }
    const day=this._days().find(item=>item.id===data?.kind);if(!day)return;
    if(action==='enabled'&&day.confirm_disable&&settings.types[day.id].enabled){
      this._disableTarget=day.id;this.shadowRoot.getElementById('wake-confirm-dialog-title').textContent=dayTitle(day)+' ausschalten?';
      this._confirmDialog.querySelector('.modal-body p').textContent='Willst du '+dayTitle(day)+' wirklich ausschalten?';this.shadowRoot.getElementById('wake-confirm-status').textContent='';this._confirmDialog.showModal();return;
    }
    if(action==='enabled'){await this._setEnabled(data.kind,!settings.types[data.kind].enabled);return;}
    else if(action==='music'&&day.music_mode==='switchable')settings.types[data.kind].music=!settings.types[data.kind].music;
    else if(action==='preset')settings.types[data.kind].time=data.time;
    else return;
    await this._save(settings);
  }
}

const SETUP_STEPS = [
  {id:'days',label:'Tagestypen',title:'Tagestypen anlegen',description:'Lege fest, wann und wie deine verschiedenen Wecker verwendet werden.'},
  {id:'music',label:'Musik',title:'Musikkonto und Boxen',description:'Wähle ein Musikkonto und die Boxen, auf denen dein Wecker spielen soll.'},
  {id:'covers',label:'Rollläden',title:'Rollläden',description:'Optional: Wähle Rollläden und lege für jeden seine Zielposition fest.'},
  {id:'lights',label:'Licht',title:'Licht',description:'Optional: Wähle Lichter und stelle jedes einzeln ein.'},
  {id:'review',label:'Prüfen',title:'Alles richtig?',description:'Prüfe die Tagestypen, das Musikkonto und deine Geräte.'}
];

class MusicManagerAlarmCardEditor extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._epoch=0;this._step=0;this._error='';this._hint='';this._catalog=null;}
  setConfig(config){
    const first=!this._config,next={...emptyConfig(),...config};
    const legacy=Object.hasOwn(next,'replace_automation');delete next.replace_automation;
    for(const kind of ['speakers','covers','lights'])next[kind]=copy(list(next[kind]));
    next.days=copy(Array.isArray(next.days)?next.days:[]);delete next.header;
    this._config=next;this._ensure();this._render();this._load();
    if(first&&!config?.card_id||legacy)queueMicrotask(()=>this._emit());
  }
  set hass(hass){
    const changed=this._hass?.user?.id!==hass?.user?.id||this._hass?.connection!==hass?.connection;
    this._hass=hass;observeFamilyAccess(this,'wecker_manager',()=>{this._render?.();this._load?.(true);});
    if(changed){this._epoch++;this._loading=false;this._catalog=null;this._loadedKey=null;this._locked=false;this._managingDays=false;this._editingCard=false;this._dayEdit=null;this._unsubscribe?.();this._unsubscribe=null;this._subscribe();this._load();}
  }
  connectedCallback(){
    this._ensure();
    if(!this._unbind)this._unbind=bindUI(this.shadowRoot,event=>this._action(event));
    if(!this._change){this._change=event=>this._changeField(event);this.shadowRoot.addEventListener('change',this._change);}
    if(!this._textInput){this._textInput=event=>{if(this._loading||this._creating)return;if(event.target.id==='wake-name')this._config.name=event.target.value;if(event.target.id==='day-name'&&this._dayEdit)this._setDayName(event.target.value);if(event.target.id==='day-display-name'&&this._dayEdit){this._dayEdit.display_name=event.target.value;this._displayLinked=false;}};this.shadowRoot.addEventListener('input',this._textInput);}
    this._subscribe();this._load();this._render();
  }
  disconnectedCallback(){releaseFamilyAccess(this);this._epoch++;this._loading=false;this._unsubscribe?.();this._unsubscribe=null;this._unbind?.();this._unbind=null;this.shadowRoot.removeEventListener('change',this._change);this._change=null;this.shadowRoot.removeEventListener('input',this._textInput);this._textInput=null;}
  _ensure(){
    if(this._body)return;
    this.shadowRoot.innerHTML=`<style>${UI_CSS}
      :host{min-width:0}.setup-flow,.setup-page,.setup-list,.setup-dialog-content{display:grid;gap:16px;min-width:0}
      .setup-steps .card-top{flex-wrap:wrap}.setup-steps nav{flex-wrap:wrap;min-width:0}
      .setup-steps nav button{flex:1 1 auto}.setup-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;position:sticky;bottom:0;padding-block:12px;background:var(--ha-card-background,var(--card-background-color,#fff));z-index:1}
      .setup-list .setting-row{min-width:0}.setup-list .row-text{min-width:0;overflow-wrap:anywhere}
      .setup-choices .fui-selection-list{max-height:320px;overflow-y:auto;overscroll-behavior:contain}
      .setup-day-row{display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px;align-items:center;min-width:0}.setup-day-row>ha-icon{color:var(--primary-color,#03a9f4);--mdc-icon-size:var(--fui-icon)}.setup-day-row>.setting-row{min-width:0}.setup-day-icon{display:flex;align-items:center;gap:12px}.setup-day-icon>.field{flex:1;min-width:0}.setup-day-icon>ha-icon{color:var(--primary-color,#03a9f4);flex:0 0 var(--fui-icon);width:var(--fui-icon);height:var(--fui-icon);--mdc-icon-size:var(--fui-icon)}
      .setup-dialog-content .field{min-width:0}.setup-dialog-content .position-control{min-width:0}
      @media(max-width:400px){.setup-footer button{flex:1}.setup-choices .fui-selection-list{max-height:50dvh}}
    </style><div class="setup-flow" id="setup-body"></div>
    ${dialog({id:'setup-picker',title:'Geräte auswählen',content:'<div class="setup-choices" id="setup-picker-body"></div>',actions:button({label:'Abbrechen',action:'picker-cancel'})+button({label:'Übernehmen',action:'picker-save',variant:'primary'})})}
    ${dialog({id:'setup-device',title:'Gerät einstellen',content:'<div class="setup-dialog-content" id="setup-device-body"></div>',actions:button({label:'Abbrechen',action:'device-cancel'})+button({label:'Übernehmen',action:'device-save',variant:'primary'})})}
    ${dialog({id:'setup-day',title:'Tagestyp einstellen',content:'<div id="setup-day-error"></div><div class="setup-dialog-content" id="setup-day-body"></div>',actions:button({label:'Abbrechen',action:'day-cancel'})+button({label:'Übernehmen',action:'day-save',variant:'primary'})})}
    ${confirmDialog({id:'setup-day-confirm',title:'Tagestyp ausschalten und entfernen?',message:'Dieser Tagestyp ist aktiv. Willst du ihn ausschalten und entfernen?',confirmLabel:'Ausschalten und entfernen',confirmAction:'day-confirm-remove'})}`;
    this._body=this.shadowRoot.getElementById('setup-body');
    this._pickerDialog=this.shadowRoot.getElementById('setup-picker');this._deviceDialog=this.shadowRoot.getElementById('setup-device');this._dayDialog=this.shadowRoot.getElementById('setup-day');this._dayConfirm=this.shadowRoot.getElementById('setup-day-confirm');
    this._dayDialog.addEventListener('close',()=>{if(!this._dayDialog.open)this._dayEdit=null;});
    this._pickerDialog.addEventListener('close',()=>{this._selection=null;});
    this._deviceDialog.addEventListener('close',()=>{this._edit=null;});
  }
  _emit(){this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:copy(this._config)},bubbles:true,composed:true}));}
  async _subscribe(){
    if(!this.isConnected||this._unsubscribe||this._subscriptionPending||!this._hass?.connection?.subscribeEvents)return;
    const epoch=this._epoch;this._subscriptionPending=true;
    try{const unsubscribe=await this._hass.connection.subscribeEvents(event=>{if(event.data?.day_templates||event.data?.alarm_id===this._config?.alarm_id){if(this._loading||this._creating)this._again=true;else this._load(true);}},'wecker_manager_card_updated');if(epoch!==this._epoch)unsubscribe();else this._unsubscribe=unsubscribe;}
    catch{}finally{this._subscriptionPending=false;}
  }
  async _load(force=false){
    if(!this.isConnected||!this._hass?.user?.id||!this._config||this._loading||this._creating)return;
    const key=[this._config.card_id,this._config.alarm_id,this._config.owner_id,this._config.setup_id||''].join('/');
    if(!force&&key===this._loadedKey)return;
    const epoch=this._epoch;this._loading=true;this._render();
    try{
      const prepared=this._config.setup_id&&!this.directSave?await this._hass.callWS({type:'wecker_manager/card',action:'setup_status',setup_id:this._config.setup_id}):null;
      const record=prepared?.pending?prepared.preview:await this._hass.callWS({type:'wecker_manager/card',action:'get',card_id:this._config.card_id,alarm_id:this._config.alarm_id});
      if(epoch!==this._epoch)return;
      this._pendingPrepared=Boolean(prepared?.pending);this._pendingRevision=prepared?.base_revision;if(prepared?.pending)this._preparedConfig=copy(prepared.config);
      this._locked=record.exists;this._replaces=record.replaces_card;this._record=record;
      if(record.exists&&!this._managingDays&&!this._editingCard){this._config={...this._config,...(prepared?.pending?copy(prepared.config):{...copy(record.binding),days:copy(record.days||defaultDays(record.binding.calendar_entity)),...(record.name?{name:record.name}:{})})};if(this.autoEdit&&(this._hass.user.is_admin||this._familyAccess?.manage))this._startEditing();}
      if(!record.exists||(this._hass.user.is_admin||this._familyAccess?.manage)){
        const owner=this._config.owner_id;
        const response=await this._hass.callWS({type:'wecker_manager/card',action:'catalog',...(owner?{owner_id:owner}:{})});
        if(epoch!==this._epoch||owner!==this._config.owner_id){this._again=true;return;}
        const catalog=Object.fromEntries(['accounts','speakers','covers','lights','calendars','scripts','shared_days','hue_scenes'].map(kind=>[kind,list(response?.[kind])]));
        this._catalog=catalog;
        const c=this._config;
        if(owner&&(!record.exists||this._editingCard)){
          let removed=0;
          for(const kind of ['speakers','covers','lights']){
            const allowed=new Set((catalog[kind]||[]).map(i=>i.id));
            const kept=c[kind].filter(i=>allowed.has(kind==='speakers'?i:i.entity_id));removed+=c[kind].length-kept.length;c[kind]=kept;
          }
          if(c.calendar_entity&&!(catalog.calendars||[]).some(i=>i.id===c.calendar_entity)){c.calendar_entity='';removed++;}
          this._migrateLegacyScene();if(this._pruneScene())removed++;
          if(removed){this._hint='Geräte ohne Freigabe für dieses Musikkonto wurden aus der Auswahl entfernt.';this._emit();}
          if(!this._calendarsValid())this._hint='Ein Kalender ist für dieses Musikkonto nicht freigegeben. Bitte prüfe die Kalenderauswahl bei den Tagestypen.';
        }
      }
      this._loadedKey=key;this._error='';
    }catch(error){if(epoch===this._epoch)this._error=message(error);}
    finally{if(epoch===this._epoch){this._loading=false;this._render();if(this._again){this._again=false;queueMicrotask(()=>this._load(true));}}}
  }
  _label(kind,id){return this._catalog?.[kind]?.find(i=>i.id===id)?.label||this._hass?.states?.[id]?.attributes?.friendly_name||id;}
  _canDim(){return this._config.lights.some(item=>(this._catalog?.lights?.find(i=>i.id===item.entity_id)?.attributes?.supported_color_modes||[]).some(mode=>!['onoff','unknown'].includes(mode)));}
  _lightMembers(id,seen=new Set()){
    if(seen.has(id))return [];const item=this._catalog?.lights?.find(light=>light.id===id);if(!item)return [];
    const children=item.attributes?.entity_id;if(!Array.isArray(children)||!children.length)return item.attributes?.is_hue_group?[]:[id];
    const next=new Set(seen).add(id),groups=children.map(child=>this._lightMembers(child,next));return groups.every(group=>group.length)?[...new Set(groups.flat())]:[];
  }
  _matchingHueScenes(){
    const groups=this._config.lights.map(item=>this._lightMembers(item.entity_id)),selected=new Set(groups.flat());
    return list(this._catalog?.hue_scenes).filter(scene=>scene.members.length&&scene.members.every(id=>selected.has(id))&&groups.every(group=>!group.some(id=>scene.members.includes(id))||group.every(id=>scene.members.includes(id))));
  }
  _sceneCovers(id){const scene=this._matchingHueScenes().find(scene=>scene.id===this._config.hue_scene),members=this._lightMembers(id);return scene&&members.length&&members.every(member=>scene.members.includes(member));}
  _lightSceneChoices(id){return list(this._catalog?.hue_scenes).filter(scene=>list(scene.lights).includes(id));}
  _migrateLegacyScene(){if(!this._config.hue_scene)return;const covered=this._config.lights.filter(light=>this._sceneCovers(light.entity_id));if(covered.length&&covered.every(light=>this._lightSceneChoices(light.entity_id).some(scene=>scene.id===this._config.hue_scene))){for(const light of covered)light.hue_scene=this._config.hue_scene;this._config.hue_scene='';}}
  _pruneScene(){let changed=false;if(this._config.hue_scene&&!this._matchingHueScenes().some(scene=>scene.id===this._config.hue_scene)){this._config.hue_scene='';changed=true;}for(const light of this._config.lights)if(light.hue_scene&&!this._lightSceneChoices(light.entity_id).some(scene=>scene.id===light.hue_scene)){delete light.hue_scene;changed=true;}if(changed)this._hint='Eine Hue-Szene passt nicht mehr zur Lichtauswahl. Bitte die Szene im Dialog der betreffenden Lampe neu wählen.';return changed;}
  _daysValid(){const days=this._config.days;return Boolean(String(this._config.name??'Wecker').trim())&&days.length>0&&days.length<=12&&new Set(days.map(d=>d.id)).size===days.length&&new Set(days.map(dayName)).size===days.length&&days.every(d=>String(d.name||'').trim()&&Array.isArray(d.weekdays)&&d.weekdays.length&&/^mdi:[a-z0-9-]+$/.test(d.icon));}
  _calendarsValid(){return !this._config.owner_id||this._config.days.every(d=>!d.calendar_entity||this._catalog?.calendars.some(c=>c.id===d.calendar_entity));}
  _musicValid(){return Boolean(this._config.owner_id&&this._config.speakers.length&&String(this._config.name??'Wecker').trim()&&this._calendarsValid());}
  _render(){
    if(!this._body||!this._config)return;
    if(this._locked&&!this._managingDays&&!this._editingCard){for(const modal of [this._pickerDialog,this._deviceDialog,this._dayDialog])if(modal.open)modal.close();for(const id of ['setup-picker-body','setup-device-body','setup-day-body'])this.shadowRoot.getElementById(id).replaceChildren();this._body.innerHTML=notice(this._pendingPrepared?'Einrichtung geprüft. Speichere jetzt die Dashboardkarte mit „Speichern“. Erst dann wird der Wecker übernommen.':'Die gesamte Karte kann bearbeitet werden. Weckzeiten und Aktivierungen bleiben erhalten.')+((this._hass?.user?.is_admin||this._familyAccess?.manage)?button({label:'Karte bearbeiten',action:'edit-card',variant:'primary'})+(!this._pendingPrepared&&this.directSave?button({label:'Tagestypen bearbeiten',action:'manage-days'}):''):'');return;}
    if(!this._catalog){this._body.innerHTML=(this._loading?loadingState('Einrichtung wird geladen …'):'')+(this._error?notice(this._error,{error:true})+button({label:'Erneut laden',action:'editor-reload'}):'');return;}
    if(this._managingDays){this._body.innerHTML=row({title:'Tagestypen bearbeiten',description:'Die Geräte bleiben unverändert. Bestehende Tagestypen behalten ihre Zeiten.'})+(this._error?notice(this._error,{error:true}):'')+this._daysPage()+`<div class="setup-footer">${button({label:'Abbrechen',action:'manage-days-cancel',disabled:this._creating})}${button({label:this._creating?'Wird gespeichert …':'Tagestypen speichern',action:'manage-days-save',variant:'primary',disabled:this._creating||!this._daysValid()||!this._calendarsValid()})}</div>`;return;}
    const step=SETUP_STEPS[this._step],busy=this._loading||this._creating;
    const next=this._step===2&&!this._config.covers.length?'Ohne Rollläden weiter':this._step===3&&!this._config.lights.length?'Ohne Licht weiter':`Weiter zu ${SETUP_STEPS[this._step+1]?.label||'Prüfen'}`;
    this._body.innerHTML=`<div class="setup-steps">${navigation({label:'Einrichtungsschritte',items:SETUP_STEPS,active:step.id,settings:false,help:false})}</div>
      ${row({title:`Schritt ${this._step+1} von ${SETUP_STEPS.length} · ${step.title}`,description:step.description})}
      ${this._error?notice(this._error,{error:true}):''}${this._hint?notice(this._hint):''}${this._loading?loadingState('Geräte werden geladen …'):''}
      <div class="setup-page" id="setup-page">${this._page()}</div>
      <div class="setup-footer">${button({label:'Zurück',action:'setup-back',disabled:busy||this._step===0})}${this._editingCard?button({label:'Abbrechen',action:'edit-card-cancel',disabled:busy}):''}${this._step===SETUP_STEPS.length-1?button({label:this._creating?'Wird geprüft …':this.directSave?(this._editingCard?'Änderungen speichern':'Wecker anlegen'):'Einrichtung übernehmen',action:'setup-finish',variant:'primary',disabled:busy||!this._daysValid()||!this._musicValid()}):button({label:next,action:'setup-next',variant:'primary',disabled:busy||!this._daysValid()||this._step===1&&!this._musicValid()})}</div>`;
    for(const button of this._body.querySelectorAll('button,input,select'))if(busy)button.disabled=true;
  }
  _page(){
    const c=this._config,cat=this._catalog;
    if(this._step===0)return field({id:'wake-name',label:'Name des Weckers',value:c.name??'Wecker',maxLength:80,required:true})+this._daysPage();
    if(this._step===1&&!cat.accounts.length)return notice('Richte zuerst ein persönliches Musikkonto im Music Manager ein. Lade die Einrichtung danach erneut.')+button({label:'Erneut laden',action:'editor-reload'});
    if(this._step===1)return selectField({id:'wake-owner',label:'Musikkonto',value:c.owner_id,required:true,options:[{value:'',label:'Musikkonto auswählen'},...cat.accounts]})+
      (c.owner_id?row({title:'Musikboxen',description:c.speakers.length?`${c.speakers.length} ausgewählt`:'Wähle mindestens eine Box.',trailing:button({label:c.speakers.length?'Auswahl ändern':'Boxen auswählen',action:'picker-open',data:{kind:'speakers'}})})+this._selected('speakers'):'<p class="hint">Wähle zuerst dein Musikkonto. Danach stehen die dafür freigegebenen Boxen zur Auswahl.</p>');
    if(this._step===2)return row({title:'Gewählte Rollläden',description:c.covers.length?`${c.covers.length} ausgewählt`:'Dein Wecker funktioniert auch ohne Rollläden.',trailing:button({label:c.covers.length?'Auswahl ändern':'Rollläden auswählen',action:'picker-open',data:{kind:'covers'}})})+this._selected('covers');
    if(this._step===3)return row({title:'Gewählte Lichter',description:c.lights.length?`${c.lights.length} ausgewählt`:'Dein Wecker funktioniert auch ohne Licht.',trailing:button({label:c.lights.length?'Auswahl ändern':'Lichter auswählen',action:'picker-open',data:{kind:'lights'}})})+(c.hue_scene?notice('Die bisherige gemeinsame Hue-Szene bleibt erhalten. Zum individuellen Einstellen zuerst auf Einzelwerte wechseln.')+button({label:'Auf Einzelwerte wechseln',action:'clear-legacy-scene'}):'')+this._selected('lights')+
      selectField({id:'setup-signal-script',label:'Skript für das Lichtsignal',value:c.signal_script||'',options:[{value:'',label:'Ohne Lichtsignal'},...(this._catalog.scripts||[]).map(s=>({value:s.id,label:s.label}))]})+
      (c.signal_script?selectField({id:'setup-signal-day',label:'Tagestyp für den Schultagswecker',value:c.signal_day||'',options:[{value:'',label:'Schultag auswählen'},...c.days.map(d=>({value:d.id,label:dayName(d)}))],hint:'Die bis zu drei Uhrzeiten legst du in den Wecker-Einstellungen fest.'}):'');
    const account=cat.accounts.find(i=>i.value===c.owner_id)?.label||'Kein Konto';
    const summary=(title,description,step)=>row({title,description,trailing:button({label:'Ändern',action:'setup-go',data:{step}})});
    return (this._replaces?notice('Diese Neuanlage ersetzt die bisherige Karte für diesen Wecker.'): '')+
      summary('Tagestypen',`${c.days.length} eingerichtet`,0)+this._daysList(true)+
      summary('Wecker',c.name||'Wecker',0)+summary('Musikkonto',account,1)+this._selected('speakers',true)+
      summary('Rollläden',c.covers.length?`${c.covers.length} ausgewählt`:'Keine',2)+this._selected('covers',true)+
      summary('Licht',c.lights.length?`${c.lights.length} ausgewählt`+(c.hue_scene?' · Hue-Szene: '+this._label('hue_scenes',c.hue_scene):''):'Keines',3)+this._selected('lights',true);
  }
  _daysList(readOnly=false){
    return `<div class="setup-list">${this._config.days.map(day=>`<div class="setup-day-row"><ha-icon icon="${escapeHtml(day.icon)}" aria-hidden="true"></ha-icon>${row({title:day.name,description:(day.display_name&&day.display_name!==day.name?'Anzeigename: '+day.display_name+' · ':'')+weekdayText(day.weekdays)+' · '+(day.music_mode==='always'?'Musik immer an':'Musik schaltbar')+' · '+(day.confirm_disable?'Ausschalten mit Bestätigung':'Ausschalten per Klick')+(day.calendar_entity?' · '+this._label('calendars',day.calendar_entity)+' · '+calendarText(day):' · ohne Kalender'),trailing:readOnly?'':iconButton({icon:'edit',label:day.name+' einstellen',action:'day-edit',data:{kind:day.id}})+iconButton({icon:'trash',label:day.name+' entfernen',action:'day-remove',data:{kind:day.id}})})}</div>`).join('')}</div>`;
  }
  _daysPage(){const shared=[...new Map(this._catalog.shared_days.map(t=>[dayRule(t),t])).values()].filter(t=>!this._config.days.some(d=>d.template_id===t.id));return (!this._config.days.length?notice('Noch keine Tagestypen angelegt. Verwende einen vorhandenen Tagestyp oder lege einen neuen an.'):'')+this._daysList()+(shared.length?`<div class="setup-dialog-content">${selectField({id:'setup-shared-day',label:'Gemeinsamen Tagestyp verwenden',value:this._sharedChoice||'',options:[{value:'',label:'Tagestyp auswählen'},...shared.map(t=>({value:t.id,label:t.name+' · '+weekdayText(t.weekdays)}))]})}${button({label:'Tagestyp übernehmen',action:'day-use',disabled:!this._sharedChoice||this._config.days.length>=12})}</div>`:'')+button({label:'Neuen Tagestyp anlegen',icon:'add',action:'day-add',disabled:this._config.days.length>=12})+notice('Gemeinsame Tagestypen können auf mehreren Weckerkarten verwendet werden. Weckzeit, Aktivierung und Musikschalter bleiben je Karte getrennt. Nur ganztägige Termine zählen.');}
  _setDayName(value){this._dayEdit.name=value;if(this._displayLinked){this._dayEdit.display_name=value;const input=this.shadowRoot.getElementById('day-display-name');if(input)input.value=value;}}
  _openDay(kind,shared=null){
    const day=this._config.days.find(d=>d.id===kind)||(shared?existingDay(this._config.days,{...shared,template_id:shared.id}):null);
    this._dayEdit=day?{...copy(day),calendar_mode:calendarMode(day)}:{id:freshId().replace('wake_','day_'),name:'',icon:'mdi:alarm',weekdays:[],music_mode:'switchable',confirm_disable:false,calendar_entity:'',calendar_mode:'no_event'};
    if(shared)Object.assign(this._dayEdit,{name:shared.name,display_name:shared.display_name||shared.name,icon:shared.icon,weekdays:copy(shared.weekdays),calendar_entity:shared.calendar_entity,calendar_mode:shared.calendar_mode,template_id:shared.id,template_revision:shared.revision,...(!day?{music_mode:shared.music_mode||'switchable',confirm_disable:shared.confirm_disable??false}:{})});
    this._applyPolicies=false;
    this._displayLinked=!day?.display_name&&!shared?.display_name;
    const d=this._dayEdit;d.display_name=dayTitle(d)||'';
    const symbols=DAY_SYMBOLS.some(s=>s.value===d.icon)?DAY_SYMBOLS:[...DAY_SYMBOLS,{value:d.icon,label:'Bisheriges Symbol'}];
    this.shadowRoot.getElementById('setup-day-error').innerHTML='';
    this.shadowRoot.getElementById('setup-day-body').innerHTML=field({id:'day-name',label:'Name des Tagestyps',value:d.name,required:true,maxLength:60,hint:'Eindeutiger Name für Verwaltung und Auswahl.'})+field({id:'day-display-name',label:'Anzeigename auf der Weckerkarte',value:d.display_name,required:true,maxLength:60})+
      `<div class="setup-day-icon"><ha-icon id="day-icon-preview" icon="${escapeHtml(d.icon)}" aria-hidden="true"></ha-icon>${selectField({id:'day-icon',label:'Symbol',value:d.icon,options:symbols})}</div>`+
      weekdayPicker({id:'day-weekdays',label:'Gilt an diesen Wochentagen',values:d.weekdays,action:'day-weekdays'})+
      selectField({id:'day-music',label:'Musik',value:d.music_mode,options:[{value:'always',label:'Immer an'},{value:'switchable',label:'In der Karte ein-/ausschaltbar'}]})+
      selectField({id:'day-confirm',label:'Ausschalten des Weckers',value:d.confirm_disable?'confirm':'click',options:[{value:'click',label:'Mit einem Klick'},{value:'confirm',label:'Erst nach Bestätigung'}]})+
      (this.dayManager?'<p class="hint">Vorgaben für neue Übernahmen dieses Tagestyps.</p>': '')+
      selectField({id:'day-calendar',label:'Kalender prüfen (optional)',value:d.calendar_entity,options:[{value:'',label:'Ohne Kalenderprüfung'},...this._catalog.calendars.map(c=>({value:c.id,label:c.label}))]})+
      `<div id="day-calendar-condition"${d.calendar_entity?'':' hidden'}>${selectField({id:'day-calendar-mode',label:'Wecken an',value:d.calendar_mode,disabled:!d.calendar_entity,options:[{value:'no_event',label:'Freien Kalendertagen'},{value:'event',label:'Gebuchten Kalendertagen'}],hint:'Frei: kein ganztägiger Termin. Gebucht: mindestens ein ganztägiger Termin. Nur ganztägige Termine zählen; Termine mit Uhrzeit werden ignoriert.'})}</div>`+(d.template_id?notice(this.dayManager?'Name, Symbol, Wochentage und Kalenderregeln gelten auf allen Karten mit diesem Tagestyp. Persönliche Weckzeiten und Aktivierungen bleiben erhalten.':'Name, Symbol, Wochentage und Kalenderregeln werden gemeinsam verwendet. Änderungen gelten auch auf anderen Karten mit diesem Tagestyp. Musik und Ausschaltbestätigung gelten nur für diese Karte.'):'');
    const template=this._catalog.shared_days.find(item=>item.id===d.template_id);if(template)this.shadowRoot.getElementById('setup-day-body').insertAdjacentHTML('beforeend',notice(usageText(template)));
    if(this.dayManager&&(template?.stored_uses??template?.uses)>0)this.shadowRoot.getElementById('setup-day-body').insertAdjacentHTML('beforeend',row({title:'Musik und Ausschaltverhalten auf bestehende Wecker übernehmen',trailing:toggle({label:'Musik und Ausschaltverhalten auf bestehende Wecker übernehmen',action:'day-apply-policies',checked:false,iconOnly:true})})+'<p class="hint">Die beiden Vorgaben ersetzen dann die Einstellungen in den oben aufgeführten Weckern. Weckzeiten und Aktivierungen bleiben erhalten.</p>');
    this._dayDialog.showModal();
  }
  _saveDay(){
    const day=this._dayEdit;if(!day)return;
    day.name=this.shadowRoot.getElementById('day-name').value.trim();day.display_name=this.shadowRoot.getElementById('day-display-name').value.trim();
    if(!day.name||day.name.length>60||!day.display_name||day.display_name.length>60||!day.weekdays.length){this.shadowRoot.getElementById('setup-day-error').innerHTML=notice('Bitte Namen, Anzeigenamen und mindestens einen Wochentag wählen.',{error:true});return;}
    const duplicate=this._config.days.find(d=>d.id!==day.id&&dayName(d)===dayName(day));
    if(duplicate){this.shadowRoot.getElementById('setup-day-error').innerHTML=notice('Dieser Tagestyp ist bereits vorhanden. Bitte den vorhandenen Typ bearbeiten.',{error:true});return;}
    const match=this._config.days.find(d=>d.id===day.id)||(day.template_id?existingDay(this._config.days,day):null);
    const index=match?this._config.days.indexOf(match):-1;if(match)day.id=match.id;
    if(index<0)this._config.days.push(copy(day));else this._config.days[index]=copy(day);
    this._dayDialog.close();if(!this._managingDays)this._emit();this._render();
  }
  _removeDay(kind,confirmed=false){
    const day=this._config.days.find(d=>d.id===kind);if(!day)return;
    if((this._managingDays||this._editingCard)&&(this._record?.days?.find(d=>d.id===kind)?.confirm_disable??day.confirm_disable)&&this._record?.settings?.types?.[kind]?.enabled&&!confirmed){this._removeDayId=kind;this._dayConfirm.showModal();return;}
    if(confirmed){this._confirmedDays=this._confirmedDays||[];this._confirmedDays.push(kind);this._dayConfirm.close();}
    this._config.days=this._config.days.filter(d=>d.id!==kind);if(!this._managingDays)this._emit();this._render();
  }
  async _saveManagedDays(){
    if(!this._daysValid()||!this._calendarsValid())return;
    const epoch=this._epoch;this._creating=true;this._error='';this._render();
    try{
      const record=await this._hass.callWS({type:'wecker_manager/card',action:'configure_days',card_id:this._config.card_id,alarm_id:this._config.alarm_id,days:copy(this._config.days),revision:this._manageRevision,confirm_disable:this._confirmedDays||[]});
      if(epoch!==this._epoch)return;this._record=record;this._config.days=copy(record.days);this._managingDays=false;this._again=false;this._emit();
    }catch(error){if(epoch===this._epoch)this._error=message(error);}
    finally{if(epoch===this._epoch){this._creating=false;this._render();}}
  }
  _description(kind,item){
    if(kind==='covers')return `Zielposition: ${item.position} % offen`;
    if(kind==='lights'){
      if(item.hue_scene)return 'Hue-Szene: '+this._label('hue_scenes',item.hue_scene);
      if(this._sceneCovers(item.entity_id))return 'Hue-Szene: '+this._label('hue_scenes',this._config.hue_scene);
      const modes=this._catalog.lights.find(i=>i.id===item.entity_id)?.attributes?.supported_color_modes||[];
      return modes.length&&modes.every(m=>['onoff','unknown'].includes(m))?'Einschalten':`${item.brightness} % Helligkeit · ${item.color_mode==='temperature'?`${item.kelvin} K`:item.color_mode==='colour'?'gewählte Farbe':'vorhandene Lichtfarbe'}`;
    }
    return '';
  }
  _selected(kind,readOnly=false){
    return `<div class="setup-list">${this._config[kind].map((item,index)=>{
      const id=kind==='speakers'?item:item.entity_id;
      const controls=readOnly?'':(kind!=='speakers'?iconButton({icon:'edit',label:`${this._label(kind,id)} einstellen`,action:'device-open',data:{kind,index}}):'')+iconButton({icon:'trash',label:`${this._label(kind,id)} entfernen`,action:'device-remove',data:{kind,index}});
      return row({title:this._label(kind,id),description:this._description(kind,item),trailing:controls});
    }).join('')}</div>`;
  }
  _go(step){
    if(!Number.isInteger(step)||step<0||step>=SETUP_STEPS.length)return;
    if(step>0&&!this._daysValid()){this._error='Lege bitte mindestens einen vollständigen Tagestyp an.';this._step=0;this._render();return;}
    if(step>1&&!this._musicValid()){this._error='Wähle bitte ein Musikkonto, mindestens eine Musikbox und einen Namen für den Wecker. Prüfe außerdem die Kalenderfreigaben.';this._step=1;this._render();return;}
    this._step=step;this._error='';this._hint='';this._render();this._body.querySelector('[aria-current="page"]')?.focus();
  }
  _openPicker(kind){
    if(!['speakers','covers','lights'].includes(kind)||!this._config.owner_id)return;
    const title={speakers:'Musikboxen auswählen',covers:'Rollläden auswählen',lights:'Lichter auswählen'}[kind];
    let items=this._catalog[kind]||[];if(kind==='covers')items=items.filter(i=>Number(i.attributes?.supported_features||0)&4);
    const counts=new Map();for(const item of items)counts.set(item.label,(counts.get(item.label)||0)+1);
    items=items.map(i=>({...i,description:counts.get(i.label)>1?i.id:''}));
    const values=this._config[kind].map(i=>kind==='speakers'?i:i.entity_id);
    this._selection={kind,values};this.shadowRoot.getElementById('setup-picker-title').textContent=title;
    this.shadowRoot.getElementById('setup-picker-body').innerHTML=multiSelect({id:'setup-devices',label:title,items,values,action:'picker-selection',all:false,selectedFirst:true});
    this._pickerDialog.showModal();
  }
  _savePicker(){
    const selection=this._selection;if(!selection)return;
    const {kind,values}=selection,c=this._config;
    if(kind==='speakers')c.speakers=[...values];
    else c[kind]=values.map(entity_id=>c[kind].find(i=>i.entity_id===entity_id)||(kind==='covers'?{entity_id,position:100}:{entity_id,brightness:100,color_mode:'keep'}));
    if(!this._canDim())c.sunrise_minutes=0;
    if(kind==='lights')this._pruneScene();
    this._pickerDialog.close();this._emit();this._render();
  }
  _openDevice(kind,index){
    if(!['covers','lights'].includes(kind)||!this._config[kind][index])return;
    this._edit={kind,index,value:copy(this._config[kind][index])};
    this.shadowRoot.getElementById('setup-device-title').textContent=this._label(kind,this._edit.value.entity_id);
    this._renderDevice();this._deviceDialog.showModal();
  }
  _renderDevice(){
    const edit=this._edit;if(!edit)return;const item=edit.value;
    let html;
    if(edit.kind==='covers')html=rangeControl({id:'setup-position',label:'Zielposition',value:item.position,allowKeep:false,action:'device-position'})+'<p class="hint">0 % = geschlossen · 100 % = ganz geöffnet</p>';
    else{
      const attrs=this._catalog.lights.find(i=>i.id===item.entity_id)?.attributes||{},modes=attrs.supported_color_modes||[];
      const scenes=this._lightSceneChoices(item.entity_id);
      html=(scenes.length||item.hue_scene?selectField({id:'setup-hue-scene',label:'Hue-Szene für diese Lampe',value:item.hue_scene||'',disabled:Boolean(this._config.hue_scene),options:[{value:'',label:'Individuell einstellen'},...scenes.map(scene=>({value:scene.id,label:scene.label}))],hint:'Die gespeicherten Szenenwerte werden nur auf diese Lampe angewendet. Andere Lampen der Hue-Szene werden nicht mitgeschaltet.'}):'')+
        (item.hue_scene?notice('Farbe und Helligkeit werden aus der Hue-Szene übernommen.'):(modes.some(m=>!['onoff','unknown'].includes(m))?rangeControl({id:'setup-brightness',label:'Helligkeit',value:item.brightness,min:1,allowKeep:false,action:'device-brightness'}):notice('Diese Lampe wird zur Weckzeit eingeschaltet.'))+
        selectField({id:'setup-colourmode',label:'Lichtfarbe',value:item.color_mode,options:[{value:'keep',label:'Vorhandene Farbe beibehalten'},...(modes.includes('color_temp')?[{value:'temperature',label:'Farbtemperatur'}]:[]),...(modes.some(m=>['hs','xy','rgb','rgbw','rgbww'].includes(m))?[{value:'colour',label:'Farbe wählen'}]:[])]})+
        (item.color_mode==='temperature'?whiteTemperatureControl({id:'setup-kelvin',label:'Farbtemperatur',value:item.kelvin,min:attrs.min_color_temp_kelvin||2000,max:attrs.max_color_temp_kelvin||6500,action:'device-kelvin'}):item.color_mode==='colour'?colourPicker({id:'setup-rgb',label:'Farbe',value:item.rgb,action:'device-rgb'}):''));
    }
    this.shadowRoot.getElementById('setup-device-body').innerHTML=html;
  }
  _changeField(event){
    const {id,value}=event.target,c=this._config;
    if(this._loading||this._creating)return;
    if(id==='setup-shared-day'){this._sharedChoice=value;this._render();return;}
    if(this._locked&&!this._managingDays&&!this._editingCard)return;
    if(id.startsWith('day-')&&this._dayEdit){const keys={'day-name':'name','day-icon':'icon','day-music':'music_mode','day-calendar':'calendar_entity','day-calendar-mode':'calendar_mode'};if(id==='day-confirm')this._dayEdit.confirm_disable=value==='confirm';else if(id==='day-name')this._setDayName(value);else if(id==='day-display-name'){this._dayEdit.display_name=value;this._displayLinked=false;}else if(keys[id])this._dayEdit[keys[id]]=value;if(id==='day-icon')this.shadowRoot.getElementById('day-icon-preview').setAttribute('icon',value);if(id==='day-calendar'){this.shadowRoot.getElementById('day-calendar-condition').hidden=!value;this.shadowRoot.getElementById('day-calendar-mode').disabled=!value;}return;}
    if(id==='setup-signal-script'){c.signal_script=value;if(!value)c.signal_day='';this._emit();this._render();return;}
    if(id==='setup-signal-day'){c.signal_day=value;this._emit();return;}
    if(id==='wake-name'){c.name=value;this._emit();}
    else if(id==='setup-hue-scene'&&this._edit){if(value)this._edit.value.hue_scene=value;else delete this._edit.value.hue_scene;this._renderDevice();}
    else if(id==='wake-hue-scene'){c.hue_scene=value;this._emit();this._render();}
    else if(id==='wake-owner'){
      c.owner_id=value;this._error='';this._hint='';this._emit();this._loadedKey=null;this._load(true);
    }else if(id==='wake-calendar'){c.calendar_entity=value;this._emit();this._render();}
    else if(id==='setup-colourmode'&&this._edit){
      const item=this._edit.value,attrs=this._catalog.lights.find(i=>i.id===item.entity_id)?.attributes||{};
      item.color_mode=value;delete item.kelvin;delete item.rgb;
      if(value==='temperature')item.kelvin=Math.max(attrs.min_color_temp_kelvin||2000,Math.min(attrs.max_color_temp_kelvin||6500,2700));
      if(value==='colour')item.rgb=[255,180,100];this._renderDevice();
    }
  }
  _startEditing(){this._editingCard=true;this._managingDays=false;this._editRevision=this._pendingPrepared?this._pendingRevision:this._record.revision;this._confirmedDays=[];this._step=0;if(!this._pendingPrepared)this._config={...this._config,...copy(this._record.binding),calendar_entity:'',days:copy(this._record.days||defaultDays(this._record.binding.calendar_entity)),...(this._record.name?{name:this._record.name}:{})};this._error='';}
  async _finish(){
    if(this._step!==SETUP_STEPS.length-1||!this._daysValid()||!this._musicValid()||this._creating)return;
    const epoch=this._epoch;this._creating=true;this._error='';this._render();
    try{
      const response=await this._hass.callWS({type:'wecker_manager/card',action:this.directSave?(this._editingCard?'configure':'create'):'prepare_setup',config:{...fixed(this._config),name:this._config.name||'Wecker',days:copy(this._config.days)},revision:this._editRevision??this._record?.revision??0,confirm_disable:this._confirmedDays||[]});
      if(epoch!==this._epoch)return;const record=response.pending?response.preview:response;
      if(response.pending){this._pendingPrepared=true;this._pendingRevision=response.base_revision;this._preparedConfig=copy(response.config);this._config={...this._config,...copy(response.config),setup_id:response.setup_id};}
      if(epoch!==this._epoch)return;this._record=record;if(!response.pending)this._config={...this._config,...copy(record.binding),days:copy(record.days),...(record.name?{name:record.name}:{})};this._locked=true;this._editingCard=false;this._again=false;this._emit();if(!response.pending)this.dispatchEvent(new CustomEvent('wecker-card-saved',{detail:{config:copy(this._config)},bubbles:true,composed:true}));
    }catch(error){if(epoch===this._epoch)this._error=message(error);}
    finally{if(epoch===this._epoch){this._creating=false;this._render();}}
  }
  _action({action,data,value}){
    if(action==='editor-reload'){this._load(true);return;}
    if(this._loading||this._creating)return;
    if(action==='edit-card'&&(this._hass?.user?.is_admin||this._familyAccess?.manage)){this._startEditing();this._loadedKey=null;this._load(true);this._render();return;}
    if(action==='edit-card-cancel'){this._config={...this._config,...(this._pendingPrepared?copy(this._preparedConfig):{...copy(this._record.binding),days:copy(this._record.days),...(this._record.name?{name:this._record.name}:{})})};this._editingCard=false;this._error='';this._emit();this._render();this.dispatchEvent(new CustomEvent('wecker-card-cancel',{bubbles:true,composed:true}));return;}
    if(action==='manage-days'&&(this._hass?.user?.is_admin||this._familyAccess?.manage)){if(!this.directSave){this._startEditing();this._render();return;}this._managingDays=true;this._manageRevision=this._record.revision;this._confirmedDays=[];this._config.days=copy(this._record.days||this._config.days);this._render();return;}
    if(action==='manage-days-cancel'){this._config.days=copy(this._record.days||defaultDays(this._config.calendar_entity));this._managingDays=false;this._error='';this._render();return;}
    if(action==='manage-days-save'){this._saveManagedDays();return;}
    if(this._locked&&!this._managingDays&&!this._editingCard)return;
    if(action==='clear-legacy-scene'){this._config.hue_scene='';this._emit();this._render();return;}
    if(action==='day-use'){const shared=this._catalog.shared_days.find(d=>d.id===this._sharedChoice);if(shared){this._sharedChoice='';this._openDay(undefined,shared);}return;}
    if(action==='day-add'){this._openDay();return;}
    if(action==='day-edit'){this._openDay(data.kind);return;}
    if(action==='day-remove'){this._removeDay(data.kind);return;}
    if(action==='day-confirm-remove'){this._removeDay(this._removeDayId,true);return;}
    if(action==='day-cancel'){this._dayDialog.close();return;}
    if(action==='day-save'){this._saveDay();return;}
    if(action==='day-weekdays'){if(this._dayEdit)this._dayEdit.weekdays=value;return;}
    if(action==='navigate'){this._go(SETUP_STEPS.findIndex(i=>i.id===data.page));return;}
    if(action==='setup-go'){this._go(Number(data.step));return;}
    if(action==='setup-back'){this._go(this._step-1);return;}
    if(action==='setup-next'){this._go(this._step+1);return;}
    if(action==='setup-finish'){this._finish();return;}
    if(action==='picker-open'){this._openPicker(data.kind);return;}
    if(action==='picker-selection'){if(this._selection)this._selection.values=value;return;}
    if(action==='picker-cancel'){this._pickerDialog.close();return;}
    if(action==='picker-save'){this._savePicker();return;}
    if(action==='device-open'){this._openDevice(data.kind,Number(data.index));return;}
    if(action==='device-cancel'){this._deviceDialog.close();return;}
    if(action==='device-save'&&this._edit){const {kind,index,value}=this._edit;this._config[kind][index]=copy(value);this._deviceDialog.close();this._emit();this._render();return;}
    if(action==='device-remove'){
      if(!['speakers','covers','lights'].includes(data.kind))return;
      this._config[data.kind].splice(Number(data.index),1);if(!this._canDim())this._config.sunrise_minutes=0;if(data.kind==='lights')this._pruneScene();this._emit();this._render();return;
    }
    if(this._edit&&action.startsWith('device-')){
      const key={position:'position',brightness:'brightness',kelvin:'kelvin',rgb:'rgb'}[action.slice(7)];
      if(key)this._edit.value[key]=value;
    }
  }
}

class WeckerManagerDayManager extends MusicManagerAlarmCardEditor {
  constructor(){super();this.dayManager=true;this.setConfig(emptyConfig());}
  _ensure(){
    super._ensure();if(this._templateConfirm)return;
    const template=document.createElement('template');template.innerHTML=confirmDialog({id:'template-delete-confirm',title:'Gemeinsamen Tagestyp löschen?',message:'Der unbenutzte Tagestyp wird aus der gemeinsamen Auswahl entfernt.',confirmLabel:'Löschen',confirmAction:'template-confirm-delete'});this.shadowRoot.append(template.content.cloneNode(true));
    this._templateConfirm=this.shadowRoot.getElementById('template-delete-confirm');
  }
  async _load(force=false){
    if(!this.isConnected||!this._hass?.user?.id||this._loading||this._creating||this._loadedKey&&!force)return;
    if(!(this._hass.user.is_admin||this._familyAccess?.manage)){this._catalog=null;this._error='Die Tagestypen-Verwaltung ist für deine Rolle nicht freigegeben.';this._render();return;}
    const epoch=this._epoch;this._loading=true;this._render();
    try{
      const response=await this._hass.callWS({type:'wecker_manager/card',action:'catalog',refresh_usage:true});if(epoch!==this._epoch)return;
      this._catalog={shared_days:list(response.shared_days),calendars:list(response.calendars),usage_checked_at:response.usage_checked_at};
      this._config.days=this._catalog.shared_days.map(day=>({...copy(day),template_id:day.id,template_revision:day.revision,music_mode:day.music_mode||'switchable',confirm_disable:day.confirm_disable??false}));
      this._loadedKey='templates';this._error='';
    }catch(error){if(epoch===this._epoch)this._error=message(error);}
    finally{if(epoch===this._epoch){this._loading=false;this._render();if(this._again){this._again=false;queueMicrotask(()=>this._load(true));}}}
  }
  _render(){
    if(!this._body)return;const busy=this._creating||this._loading;
    this._body.innerHTML=notice('Tagestypen stehen allen Weckerkarten zur Verfügung. Name, Symbol, Wochentage und Kalenderregeln werden gemeinsam gepflegt. Musik und Ausschaltverhalten können als Vorgaben hinterlegt werden. Weckzeiten, Aktivierung und Musikschalter bleiben je Karte getrennt.')+
      button({label:'Aktualisieren',action:'refresh-usage',disabled:busy})+(this._catalog?.usage_checked_at?`<p class="hint">Zuletzt geprüft: ${escapeHtml(new Date(this._catalog.usage_checked_at).toLocaleString('de-DE'))}</p>`:'')+
      (this._error?notice(this._error,{error:true})+button({label:'Erneut laden',action:'editor-reload',disabled:busy}):'')+
      (this._loading?loadingState('Tagestypen werden geladen …'):'')+
      (this._catalog?`<div class="setup-list">${this._catalog.shared_days.map(day=>`<div class="setup-day-row"><ha-icon icon="${escapeHtml(day.icon)}" aria-hidden="true"></ha-icon>${row({title:day.name,description:'Anzeigename: '+dayTitle(day)+' · '+weekdayText(day.weekdays)+(day.calendar_entity?' · '+this._label('calendars',day.calendar_entity)+' · '+calendarText(day):' · ohne Kalender')+' · '+usageText(day),trailing:iconButton({icon:'edit',label:day.name+' bearbeiten',action:'day-edit',data:{kind:day.id},disabled:busy})+iconButton({icon:'trash',label:day.name+' löschen',action:'template-delete',data:{kind:day.id},disabled:busy||day.uses>0})})}</div>`).join('')||notice('Noch keine gemeinsamen Tagestypen angelegt.')}</div>`+button({label:'Tagestyp anlegen',icon:'add',action:'day-add',disabled:busy})+notice('Auf Dashboard- oder Statuskarten verwendete Tagestypen sind geschützt. Beim Löschen eines ungenutzten Typs werden zugehörige Wecker ohne Karte nach Bestätigung aufgeräumt.'):'');
  }
  _dialogBusy(busy){for(const modal of [this._dayDialog,this._templateConfirm])for(const control of modal.querySelectorAll('button,input,select'))control.disabled=busy;}
  async _saveDay(){
    const day=this._dayEdit;if(!day||this._creating)return;day.name=this.shadowRoot.getElementById('day-name').value.trim();day.display_name=this.shadowRoot.getElementById('day-display-name').value.trim();
    if(!day.name||day.name.length>60||!day.display_name||day.display_name.length>60||!day.weekdays.length){this.shadowRoot.getElementById('setup-day-error').innerHTML=notice('Bitte Namen, Anzeigenamen und mindestens einen Wochentag wählen.',{error:true});return;}
    const epoch=this._epoch,raw=Object.fromEntries(['id','name','display_name','icon','weekdays','calendar_entity','calendar_mode','music_mode','confirm_disable'].map(key=>[key,copy(day[key])]));
    this._creating=true;this._dialogBusy(true);this._render();
    try{
      await this._hass.callWS({type:'wecker_manager/card',action:'save_day_template',day_template:raw,revision:day.template_revision||0,apply_policies:this._applyPolicies});if(epoch!==this._epoch)return;
      this._dayDialog.close();this._again=false;this._loadedKey=null;
    }catch(error){if(epoch===this._epoch)this.shadowRoot.getElementById('setup-day-error').innerHTML=notice(message(error),{error:true});}
    finally{if(epoch===this._epoch){this._creating=false;this._dialogBusy(false);this._render();if(!this._dayDialog.open)this._load(true);}}
  }
  async _deleteTemplate(){
    const day=this._deleteTarget;if(!day||this._creating)return;const epoch=this._epoch;this._creating=true;this._dialogBusy(true);this._render();
    try{await this._hass.callWS({type:'wecker_manager/card',action:'delete_day_template',template_id:day.id,revision:day.revision,remove_cards:list(day.unassigned).map(use=>({alarm_id:use.alarm_id,card_id:use.card_id}))});if(epoch!==this._epoch)return;this._again=false;this._loadedKey=null;}
    catch(error){if(epoch===this._epoch)this._error=message(error);}
    finally{if(epoch===this._epoch){this._creating=false;this._dialogBusy(false);this._templateConfirm.close();this._deleteTarget=null;this._render();if(!this._loadedKey)this._load(true);}}
  }
  _action(event){
    if(this._creating||this._loading)return;
    if(event.action==='day-apply-policies'){this._applyPolicies=Boolean(event.checked);event.element.setAttribute('aria-checked',String(this._applyPolicies));event.element.classList.toggle('on',this._applyPolicies);return;}
    if(event.action==='refresh-usage'){this._load(true);return;}
    if(event.action==='template-delete'){const day=this._catalog?.shared_days.find(day=>day.id===event.data.kind);if(day&&!day.uses){this._deleteTarget=copy(day);this._templateConfirm.querySelector('.modal-body p').textContent='„'+day.name+'“ aus der gemeinsamen Auswahl löschen?'+(list(day.unassigned).length?' Dabei werden diese gespeicherten Wecker ohne Dashboardkarte entfernt: '+usageNames(day.unassigned)+'.':'');this._templateConfirm.showModal();}return;}
    if(event.action==='template-confirm-delete'){this._deleteTemplate();return;}
    super._action(event);
  }
}

class WeckerManagerAlarmManager extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._epoch=0;this._filter='unused';this._error='';}
  set hass(hass){
    const changed=this._hass?.user?.id!==hass?.user?.id||this._hass?.connection!==hass?.connection||this._isAdmin!==Boolean(hass?.user?.is_admin);this._hass=hass;observeFamilyAccess(this,'wecker_manager',()=>{this._render?.();this._load?.(true);});this._isAdmin=Boolean(hass?.user?.is_admin);
    if(changed){this._epoch++;this._data=null;this._loading=false;this._deleting=false;this._again=false;this._error='';this._target=null;this._unsubscribe?.();this._unsubscribe=null;this._subscribing=false;if(this._confirm?.open)this._confirm.close();if(this._confirm)this._confirm.querySelector('.modal-body p').textContent='';this._ensure();this._render();this._load();this._subscribe();}
  }
  connectedCallback(){this._ensure();this._unbind=bindUI(this.shadowRoot,event=>this._action(event));this._load();this._subscribe();}
  disconnectedCallback(){releaseFamilyAccess(this);this._epoch++;this._loading=false;this._deleting=false;this._again=false;this._subscribing=false;this._unsubscribe?.();this._unsubscribe=null;this._unbind?.();this._unbind=null;}
  _ensure(){
    if(this._body)return;
    this.shadowRoot.innerHTML=`<style>${UI_CSS}:host{min-width:0}.row-text{overflow-wrap:anywhere}</style><div id="alarm-manager-body"></div>${confirmDialog({id:'stored-alarm-delete',title:'Ungenutzten Wecker löschen?',message:'',confirmLabel:'Wecker löschen',confirmAction:'stored-confirm-delete'})}`;
    this._body=this.shadowRoot.getElementById('alarm-manager-body');this._confirm=this.shadowRoot.getElementById('stored-alarm-delete');this._confirm.addEventListener('close',()=>{if(!this._deleting)this._target=null;});this._render();
  }
  async _subscribe(){
    if(!this.isConnected||!(this._hass?.user?.is_admin||this._familyAccess?.manage)||this._unsubscribe||this._subscribing||!this._hass.connection?.subscribeEvents)return;
    const epoch=this._epoch;this._subscribing=true;
    try{const unsubscribe=await this._hass.connection.subscribeEvents(event=>{if(event.data?.alarm_id||event.data?.day_templates)this._load();},'wecker_manager_card_updated');if(epoch!==this._epoch)unsubscribe();else this._unsubscribe=unsubscribe;}
    catch{}finally{if(epoch===this._epoch)this._subscribing=false;}
  }
  async _load(){
    if(!this.isConnected||!(this._hass?.user?.is_admin||this._familyAccess?.manage))return;
    if(this._loading||this._deleting){this._again=true;return;}
    const epoch=this._epoch;this._loading=true;this._render();
    try{const data=await this._hass.callWS({type:'wecker_manager/card',action:'list_cards'});if(epoch!==this._epoch)return;this._data={cards:list(data.cards),usage_checked_at:data.usage_checked_at};this._error='';}
    catch(error){if(epoch===this._epoch)this._error=message(error);}
    finally{if(epoch===this._epoch){this._loading=false;this._render();if(this._again){this._again=false;queueMicrotask(()=>this._load());}}}
  }
  _render(){
    if(!this._body)return;
    if(!(this._hass?.user?.is_admin||this._familyAccess?.manage)){this._body.innerHTML=notice('Die Weckerverwaltung ist für deine Rolle nicht freigegeben.');return;}
    const busy=this._loading||this._deleting,cards=list(this._data?.cards).filter(card=>this._filter==='all'||!list(card.dashboards).length);
    this._body.innerHTML=`<div class="toolbar">${filterButton({label:'Ungenutzte',action:'stored-filter',selected:this._filter==='unused',data:{filter:'unused'}})}${filterButton({label:'Alle',action:'stored-filter',selected:this._filter==='all',data:{filter:'all'}})}${button({label:'Aktualisieren',action:'stored-refresh',disabled:busy})}</div>`+
      (this._data?.usage_checked_at?`<p class="hint">Zuletzt geprüft: ${escapeHtml(new Date(this._data.usage_checked_at).toLocaleString('de-DE'))}</p>`:'')+
      (this._error?notice(this._error,{error:true}):'')+(this._loading?loadingState('Wecker werden geprüft …'):'')+
      (this._data?cards.map(card=>row({title:card.name,description:[card.owner,list(card.days).join(', '),'Boxen: '+list(card.speakers).join(', '),list(card.dashboards).length?'Verwendet auf: '+card.dashboards.join(', '):'Keine Dashboard- oder Statuskarte',card.blocked_reason].filter(Boolean).join(' · '),trailing:iconButton({icon:'trash',label:card.name+' löschen',action:'stored-delete',data:{alarm:card.alarm_id},disabled:busy||!card.can_delete})})).join('')||notice(this._filter==='unused'?'Keine ungenutzten Wecker vorhanden.':'Keine gespeicherten Wecker vorhanden.'):'')+
      notice('Löschen entfernt den gewählten Wecker und seine Musikzuordnung. Gemeinsame Tagestypen bleiben erhalten.');
    for(const control of this._body.querySelectorAll('button'))if(busy)control.disabled=true;
    for(const control of this._confirm.querySelectorAll('button'))control.disabled=Boolean(this._deleting);
  }
  async _delete(){
    const target=this._target;if(!target||this._deleting)return;const epoch=this._epoch;this._deleting=true;this._error='';this._render();let saved=false;
    try{await this._hass.callWS({type:'wecker_manager/card',action:'delete_card',alarm_id:target.alarm_id,card_id:target.card_id,revision:target.revision});if(epoch!==this._epoch)return;saved=true;}
    catch(error){if(epoch===this._epoch)this._error=message(error);}
    finally{if(epoch===this._epoch){this._deleting=false;this._confirm.close();this._target=null;this._render();const again=this._again;this._again=false;if(saved||again)this._load();}}
  }
  _action({action,data}){
    if(this._loading||this._deleting||!(this._hass?.user?.is_admin||this._familyAccess?.manage))return;
    if(action==='stored-filter'){this._filter=data.filter==='all'?'all':'unused';this._render();return;}
    if(action==='stored-refresh'){this._load();return;}
    if(action==='stored-delete'){const card=this._data?.cards.find(card=>card.alarm_id===data.alarm);if(!card?.can_delete)return;this._target=copy(card);this._confirm.querySelector('.modal-body p').textContent='„'+card.name+'“ ('+card.owner+') dauerhaft löschen? Seine Weckzeiten und Musikzuordnung werden entfernt. Gemeinsame Tagestypen bleiben erhalten.';this._confirm.showModal();return;}
    if(action==='stored-confirm-delete')this._delete();
  }
}

class WeckerManagerStatusEditor extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.addEventListener('change',event=>{if(!this._config)return;const key=event.target.dataset.config;if(!key)return;this._config[key]=event.target.value.trim();this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:copy(this._config)},bubbles:true,composed:true}));});}
  setConfig(config){this._config={...config};this.shadowRoot.innerHTML=`<style>${UI_CSS}.status-fields{display:grid;gap:16px}</style>${notice('Alarm-ID und Karten-ID aus der YAML-Konfiguration der zugehörigen Weckerkarte kopieren. Diese Übersicht zeigt deren aktuellen Zustand und ändert keine Einstellungen.')}<div class="status-fields">${['name','alarm_id','card_id'].map((key,index)=>field({id:'status-'+key,label:['Überschrift','Alarm-ID','Karten-ID'][index],value:config[key]||'',required:index>0}).replace('<input ',`<input data-config="${key}" `)).join('')}</div>`;}
  set hass(value){this._hass=value;observeFamilyAccess(this,'wecker_manager',()=>{if(typeof this._render==='function')this._render();});}
}

class WeckerManagerStatusCard extends MusicManagerAlarmCard {
  static getConfigElement(){return document.createElement('wecker-manager-status-editor');}
  static getStubConfig(){return {type:'custom:wecker-manager-status-card',name:'Wecker',alarm_id:'',card_id:''};}
  getCardSize(){return Math.ceil((48+(this._data?.days?.length||3)*40)/50);}
  _ensure(){
    if(!this._config||this._body)return;
    this.shadowRoot.innerHTML=`<style>${UI_CSS}.status-title{padding:16px 16px 8px}.status-content{padding:0 16px 12px}.status-line{display:grid;grid-template-columns:var(--fui-icon) 12px minmax(0,1fr) auto;align-items:center;gap:4px;min-height:var(--fui-touch)}.status-time{text-align:end;white-space:nowrap;font-variant-numeric:tabular-nums}.wake-symbol{display:grid;place-items:center;color:var(--primary-color,#03a9f4)}.status-line.active{background:color-mix(in srgb,var(--primary-color,#03a9f4) 14%,transparent);border-radius:8px}.wake-symbol ha-icon{display:block;width:var(--fui-icon);height:var(--fui-icon);--mdc-icon-size:var(--fui-icon)}.status-dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:var(--secondary-text-color,#727272)}.status-dot.on{background:var(--primary-color,#03a9f4)}</style><ha-card><h3 class="status-title" id="status-title"></h3><div class="status-content"><div id="status-error" aria-live="polite"></div><div id="status-types"></div></div></ha-card>`;
    this._body=this.shadowRoot.getElementById('status-types');this._render();
  }
  _accept(data){if(data.exists)this._config={...this._config,...copy(data.binding)};this._data=data;this._dayKey=null;this._loadDay();}
  _render(){
    if(!this._body)return;this.shadowRoot.getElementById('status-title').textContent=this._config.name||this._data?.name||'Wecker';
    if(this._familyAccess&&!this._familyAccess.use_own&&!this._hass?.user?.is_admin&&!this._hass?.user?.is_owner){this._body.replaceChildren();this.shadowRoot.getElementById('status-error').innerHTML=notice('Eigenen Wecker verwalten ist für deine Rolle nicht freigegeben.');return;}
    this.shadowRoot.getElementById('status-error').innerHTML=(this._error?notice(this._error,{error:true})+button({label:'Erneut laden',action:'reload',disabled:this._busy||this._loading}):'')+(this._loading&&!this._data?.exists?loadingState('Wird geladen …'):!this._data?.exists&&this._data?notice('Die zugehörige Weckerkarte wurde nicht gefunden. Bitte Alarm-ID und Karten-ID prüfen.'):executionError(this._data,this._hass?.config?.time_zone,diagnosticsAdmin(this._hass?.user),this._busy||this._loading));
    this._body.innerHTML=this._data?.exists?this._days().map(day=>{const item=this._data.settings.types[day.id],on=item?.enabled,time=item?.time;return `<div class="status-line" data-status-kind="${escapeHtml(day.id)}" aria-label="${escapeHtml(dayTitle(day)+' · '+(on?'An':'Aus')+(time?' · '+time+' Uhr':''))}"><span class="wake-symbol" data-wake-kind="${escapeHtml(day.id)}" role="img"><ha-icon icon="${escapeHtml(day.icon)}"></ha-icon></span><span class="status-dot${on?' on':''}" aria-hidden="true"></span><span>${on?'An':'Aus'}</span><time class="status-time"${time?` datetime="${escapeHtml(time)}"`:''}>${escapeHtml(time||'–')}</time></div>`;}).join(''):'';this._renderDay();
  }
  _action({action}){if(action==='reload')this._load(true);if(action==='ack-error')this._acknowledgeError();}
}

for(const [name,element] of [['wecker-manager-time-wheel',MusicManagerTimeWheel],['wecker-manager-card',MusicManagerAlarmCard],['wecker-manager-card-editor',MusicManagerAlarmCardEditor],['wecker-manager-day-manager',WeckerManagerDayManager],['wecker-manager-alarm-manager',WeckerManagerAlarmManager],['wecker-manager-status-card',WeckerManagerStatusCard],['wecker-manager-status-editor',WeckerManagerStatusEditor]])if(!customElements.get(name))customElements.define(name,element);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type==='wecker-manager-card'))window.customCards.push({type:'wecker-manager-card',name:'Wecker',description:'Gemeinsame Tagestypen, 24-Stunden-Status und vollständig bearbeitbare Weckerkarten.',preview:true});
if(!window.customCards.some(card=>card.type==='wecker-manager-status-card'))window.customCards.push({type:'wecker-manager-status-card',name:'Wecker-Status',description:'Kompakte Statusübersicht eines vorhandenen Weckers mit Symbol, An/Aus und Weckzeit je Tagestyp.',preview:false});

})();
