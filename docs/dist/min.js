// node_modules/@keshavsoft/json-to-dom/src/v43/register/meta.js
var v = {
	version: "42.1.4",
	name: "json-to-dom"
}, 
// node_modules/@keshavsoft/json-to-dom/src/v43/register/index.js
e = (e) => {
	e && (globalThis.ks ??= {}, globalThis.ks.jsonToDom ??= {}, globalThis.ks.jsonToDom.meta = v, globalThis.ks.jsonToDom.appendToDom = e);
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/meta.js
ne = {
	version: "1.13.1",
	description: "JSON-to-DOM engine powered by decoupled external-action traversal engine"
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/registerGlobal.js
t = (e) => {
	if (typeof globalThis > "u" || typeof e != "function") return;
	globalThis.ks ??= {};
	let t = {
		meta: ne,
		buildSpecElement: e
	};
	globalThis.ks["json-to-tag"] = t, globalThis.ks.jsonToTag = t;
}, 
// node_modules/json-traversal/src/v20/traverse/traverseArray.js
i = ({ inItems: e, inFunc: t }) => {
	let n = t;
	return Array.isArray(e) ? e.map((e) => o({
		inSpec: e,
		inFunc: n
	})).flat(1e400).filter(Boolean) : [];
}, 
// node_modules/json-traversal/src/v20/traverse/traverseObject.js
a = ({ inSpec: e, inFunc: t }) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let n = typeof t == "function" ? t(e) : null;
	if (Array.isArray(e.children)) {
		let r = i({
			inItems: e.children,
			inFunc: t
		});
		if (n && typeof n.append == "function" && Array.isArray(r)) {
			let e = r.filter(Boolean);
			e.length && n.append(...e);
		}
	}
	return n;
}, 
// node_modules/json-traversal/src/v20/traverse/index.js
o = ({ inSpec: e, inFunc: t }) => e == null ? null : typeof Node < "u" && e instanceof Node ? e : Array.isArray(e) ? i({
	inItems: e,
	inFunc: t
}) : typeof e == "object" ? a({
	inSpec: e,
	inFunc: t
}) : typeof e == "string" || typeof e == "number" ? typeof document < "u" ? document.createTextNode(String(e)) : String(e) : null, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/createElement.js
s = "http://www.w3.org/2000/svg", c = /* @__PURE__ */ new Set(/* @__PURE__ */ "svg.path.symbol.use.g.circle.ellipse.rect.line.polyline.polygon.text.tspan.defs.clippath.mask.pattern.marker.lineargradient.radialgradient.stop.image.filter.fegaussianblur.femerge.femergenode".split(".")), l = ({ inTagName: e }) => {
	let t = e?.toLowerCase();
	if (!t) return null;
	if (t === "checkbox") {
		let e = document.createElement("input");
		return e.type = "checkbox", e;
	}
	return c.has(t) ? document.createElementNS(s, t) : document.createElement(t);
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyTextContent.js
u = ({ inElement: e, inTextContent: t }) => (!e || t == null || (e.textContent = t), e), 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyProperties.js
d = ({ inElement: e, inProperties: t }) => (e && t && typeof t == "object" && Object.assign(e, t), e), 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyAttributes.js
f = "http://www.w3.org/1999/xlink", p = ({ inElement: e, inAttributes: t }) => {
	let n = e;
	if (!n || !t || typeof t != "object") return n;
	let r = typeof SVGElement < "u" ? n instanceof SVGElement : n.namespaceURI === "http://www.w3.org/2000/svg";
	return Object.entries(t).forEach(([e, t]) => {
		if (e === "class") r ? n.setAttribute("class", String(t)) : n.className = t;
		else if (e === "xlink:href" || e === "href") {
			if (t != null) {
				let e = String(t);
				if (r) try {
					n.setAttributeNS(f, "href", e);
				} catch {}
				n.setAttribute("href", e), n.setAttribute("xlink:href", e);
			}
		} else typeof t == "boolean" ? t ? n.setAttribute(e, "") : n.removeAttribute(e) : t != null && n.setAttribute(e, String(t));
	}), n;
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/applyClassList.js
m = ({ inElement: e, inClassList: t }) => {
	if (!e || !t) return e;
	let n = typeof t == "string" ? t.split(/\s+/).filter(Boolean) : Array.isArray(t) ? t.filter((e) => typeof e == "string" && e.trim()) : [];
	return n.length && e.classList.add(...n), e;
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/element/buildElement.js
ee = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e) || !e.tagName) return null;
	let t = l({ inTagName: e.tagName });
	return t ? (u({
		inElement: t,
		inTextContent: e.textContent,
		inTagName: e.tagName
	}), d({
		inElement: t,
		inProperties: e.properties
	}), p({
		inElement: t,
		inAttributes: e.attributes
	}), m({
		inElement: t,
		inClassList: e.classList
	}), t) : null;
}, 
// node_modules/@keshavsoft/json-to-tag/src/v13/index.js
h = (e = {}) => o({
	inSpec: e?.spec ?? e?.inSpec ?? e,
	inFunc: ee
});
t(h);
// node_modules/spec-to-dom/src/v3/register/meta.js
var te = {
	version: "3.1.1",
	name: "spec-to-dom"
}, 
// node_modules/spec-to-dom/src/v3/register/index.js
n = (e) => {
	e && (globalThis.ks ??= {}, globalThis.ks.specToDom = {
		meta: te,
		appendToDom: e
	});
}, 
// node_modules/spec-to-dom/src/v3/index.js
g = ({ buildSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => {
	r && console.log("renderToDom 1 (content):", e);
	let i = document.getElementById(t);
	return i ? (Array.isArray(e) || e instanceof NodeList || e instanceof HTMLCollection ? n === "prepend" ? i.prepend(...e) : (n === "replace" && (i.innerHTML = ""), i.append(...e)) : n === "prepend" ? i.prepend(e) : (i.innerHTML = "", i.append(e)), r && console.log("renderToDom 2 (mounted):", i), i) : null;
};
n(g);
// node_modules/@keshavsoft/json-to-dom/src/v43/index.js
var re = ({ jsonSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => g({
	buildSpec: h(e),
	targetHtmlId: t,
	appendPosition: n,
	showLog: r
});
e(re);
// src/v63/registerGlobal/meta.js
var _ = {
	name: "json-renderers-build-table",
	version: "1.63.1"
}, 
// src/v63/registerGlobal/index.js
r = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.build ??= {}, globalThis.ks.jsonRenderers.build.table = {
		meta: _,
		render: e
	});
}, ie = {
	table: {
		headerOnly: {
			baseFromSpec: "tableHeaderOnly",
			instructions: ["buildColgroup", "buildHeader"],
			"instructions-type": [{
				type: "single",
				key: "buildColgroup"
			}, {
				type: "single",
				key: "buildHeader"
			}]
		},
		simple: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		withFooter: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildFooter",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		bodyOnly: {
			baseFromSpec: "tableBodyOnly",
			instructions: ["buildBody"],
			"instructions-type": [{
				type: "single",
				key: "buildBody"
			}]
		},
		simpleSortable: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeaderClickable",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeaderClickable"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		full: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody",
				"buildFooter",
				"set-search",
				"search-show-label",
				"search-show-helper",
				"search-show-input",
				"set-serial",
				"serial-show-serial",
				"options-show-button",
				"options-show-edit-button"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "options-search"
				},
				{
					type: "single",
					key: "search-show-label"
				},
				{
					type: "single",
					key: "search-show-helper"
				},
				{
					type: "single",
					key: "search-show-input"
				},
				{
					type: "multi",
					key: "set-serial"
				},
				{
					type: "single",
					key: "serial-show-serial"
				},
				{
					type: "multi",
					key: "options-show-button"
				},
				{
					type: "multi",
					key: "options-show-edit-button"
				}
			]
		},
		simpleWithSearch: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				},
				{
					type: "single",
					key: "options-search"
				},
				{
					type: "single",
					key: "options-search-showLabel"
				}
			]
		},
		bodyOnlyNoBase: { "instructions-type": [{
			type: "single",
			key: "buildBody"
		}] }
	},
	select: {
		simple: {
			baseFromSpec: "selectBase",
			instructions: ["buildSelectWithOptions"],
			"instructions-type": [{
				type: "single",
				key: "buildSelectWithOptions"
			}]
		},
		optionsOnly: {
			baseFromSpec: "selectOptionsOnlyBase",
			instructions: ["buildSelectOptionsOnly"],
			"instructions-type": [{
				type: "single",
				key: "buildOptionsArray"
			}]
		}
	},
	dataList: { simple: {
		baseFromSpec: "dataListSimple",
		instructions: ["buildDataListWithOptions"],
		"instructions-type": [{
			type: "single",
			key: "buildDataListWithOptions"
		}]
	} },
	searchInput: { simple: {
		baseFromSpec: "searchInputBase",
		instructions: [],
		"instructions-type": []
	} },
	form: {
		simple: {
			baseFromSpec: "formSimple",
			instructions: ["buildFormField"],
			"instructions-type": [{
				type: "single",
				key: "buildFormField"
			}]
		},
		simpleWithForm: {
			baseFromSpec: "formSimpleWithForm",
			instructions: ["buildFormField"],
			"instructions-type": [{
				type: "single",
				key: "buildFormField"
			}]
		}
	},
	accordion: {
		simple: {
			baseFromSpec: "accordionSimple",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		},
		flush: {
			baseFromSpec: "accordionFlush",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		}
	},
	card: {
		simple: {
			baseFromSpec: "cardSimple",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		},
		withHeader: {
			baseFromSpec: "cardWithHeader",
			instructions: ["buildCardHeader", "buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardHeader"
			}, {
				type: "single",
				key: "buildCardBody"
			}]
		},
		withFooter: {
			baseFromSpec: "cardWithFooter",
			instructions: [
				"buildCardHeader",
				"buildCardBody",
				"buildCardFooter"
			],
			"instructions-type": [{
				type: "multi",
				key: "card-with-footer"
			}]
		},
		imageTop: {
			baseFromSpec: "cardImageTop",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		}
	},
	list: {
		simple: {
			baseFromSpec: "listSimple",
			instructions: ["buildListItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListItems"
			}]
		},
		group: {
			baseFromSpec: "listGroup",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		},
		ordered: {
			baseFromSpec: "listOrdered",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		}
	},
	menu: {
		simple: {
			baseFromSpec: "menuSimple",
			instructions: ["buildMenuItems"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuItems"
			}]
		},
		cards: {
			baseFromSpec: "menuCardsBase",
			instructions: ["buildMenuCards"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuCards"
			}]
		},
		bs5: {
			baseFromSpec: "headerBase",
			instructions: ["buildHeaderNavItems"],
			"instructions-type": [{
				type: "single",
				key: "buildHeaderNavItems"
			}]
		},
		bs5Responsive: {
			baseFromSpec: "headerBaseResponsive",
			"instructions-type": [{
				type: "single",
				key: "buildHeaderNavItemsResponsive"
			}]
		}
	},
	htmlPage: { bs5: {
		baseFromSpec: "htmlBoilerplate",
		instructions: ["insertMenuById"],
		"instructions-type": [{
			type: "single",
			key: "insertMenuById"
		}]
	} }
}, 
// node_modules/declarative-definitions/src/v13/meta.js
ae = {
	name: "declarative-definitions",
	version: "1.13.2"
}, 
// node_modules/declarative-definitions/src/v13/register.js
oe = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.definitions = {
		meta: ae,
		data: e
	});
}, 
// node_modules/declarative-definitions/src/v13/index.js
se = ie;
oe(ie);
var ce = {
	buildHeader: {
		tagName: "th",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: {}
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{ tagName: "span" }, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		attributes: {}
	},
	buildSelect: {
		tagName: "select",
		attributes: { class: "form-select shadow-sm mb-3" },
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold text-capitalize" }
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	formSimpleWithForm: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-with-form-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
				id: "form-simple-with-form-header-id"
			},
			children: [{
				tagName: "h2",
				textContent: "Data Entry Form",
				attributes: {
					class: "h5 fw-bold mb-0 text-dark",
					id: "form-simple-with-form-title-id"
				}
			}]
		}, {
			tagName: "form",
			attributes: { id: "form-simple-with-form-form-id" },
			children: [{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-with-form-body-id",
					"data-role": "form-body"
				},
				children: []
			}, {
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-with-form-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-with-form-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-with-form-submit-button-id"
					}
				}]
			}]
		}]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: { class: "accordion-header" },
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"aria-expanded": "false"
				}
			}]
		}, {
			tagName: "div",
			attributes: {
				class: "accordion-collapse collapse",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" }
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" }
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" }
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" }
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" }
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		}
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{ tagName: "span" }, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" }
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: { class: "nav-link text-dark fw-medium" }
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" }
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" }
					},
					{
						tagName: "a",
						attributes: { class: "btn btn-outline-primary btn-sm mt-3" }
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	headerBaseResponsive: {
		tagName: "header",
		children: [{
			tagName: "nav",
			attributes: { class: "navbar navbar-expand-lg navbar-dark bg-dark border-bottom px-3 py-2" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [
					{
						tagName: "a",
						attributes: {
							href: "/",
							class: "navbar-brand d-flex align-items-center text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					},
					{
						tagName: "button",
						attributes: {
							class: "navbar-toggler",
							type: "button",
							"data-bs-toggle": "collapse",
							"data-bs-target": "#headerNavbarNav",
							"aria-controls": "headerNavbarNav",
							"aria-expanded": "false",
							"aria-label": "Toggle navigation"
						},
						children: [{
							tagName: "span",
							attributes: { class: "navbar-toggler-icon" }
						}]
					},
					{
						tagName: "div",
						attributes: {
							class: "collapse navbar-collapse justify-content-lg-end",
							id: "headerNavbarNav"
						},
						children: [{
							tagName: "ul",
							attributes: {
								class: "navbar-nav ms-lg-auto my-2 my-lg-0 text-small",
								"data-role": "header-nav-list"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	htmlBoilerplate: {
		tagName: "html",
		attributes: { lang: "en" },
		children: [{
			tagName: "head",
			children: [
				{
					tagName: "meta",
					attributes: { charset: "utf-8" }
				},
				{
					tagName: "meta",
					attributes: {
						name: "viewport",
						content: "width=device-width, initial-scale=1"
					}
				},
				{
					tagName: "title",
					textContent: "KeshavSoft App"
				},
				{
					tagName: "link",
					attributes: {
						href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
						rel: "stylesheet"
					}
				},
				{
					tagName: "link",
					attributes: {
						href: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
						rel: "stylesheet"
					}
				}
			]
		}, {
			tagName: "body",
			classList: ["bg-light", "p-4"],
			children: [
				{
					tagName: "header",
					attributes: { id: "menu-slot" },
					children: []
				},
				{
					tagName: "main",
					attributes: {
						id: "app",
						class: "container py-4"
					}
				},
				{
					tagName: "script",
					attributes: { src: "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js" }
				},
				{
					tagName: "script",
					attributes: { src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js" }
				}
			]
		}]
	}
}, 
// node_modules/declarative-spec-base/src/v5/meta.js
le = {
	name: "declarative-spec-base",
	version: "1.5.1"
}, 
// node_modules/declarative-spec-base/src/v5/register.js
ue = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec ??= {}, globalThis.ks.declarative.spec.base = {
		meta: le,
		data: e
	});
}, 
// node_modules/declarative-spec-base/src/v5/index.js
de = ce;
ue(ce);
// node_modules/declarative-instructions-single/src/v8/index.js
var et = {
	"options-search": {
		narration: "Insert the search toolbar frame before the table when a search feature is enabled.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "unshift",
			jsonPath: "$.base.children"
		},
		sourcePath: null,
		templateKey: "searchToolbar",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
	},
	"options-search-showLabel": {
		narration: "Insert the search label into its configured slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchLabel",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'table-title']"
	},
	"options-search-showHelper": {
		narration: "Insert the search helper text into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchHelper",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'search-feedback']"
	},
	"options-search-showInput": {
		narration: "Insert the search input into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchInput",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'tableSearch']"
	},
	buildHeaderClickable: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "tableHeaderClickable",
		func: "fromCollection"
	},
	buildColgroup: {
		narration: "Build column widths",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-colgroup'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildColGroup",
		func: "fromCollection"
	},
	buildHeader: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildHeader",
		func: "fromCollection"
	},
	buildFooter: {
		type: "single",
		narration: "Build table footer",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-footer-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFooter",
		func: "fromCollection"
	},
	buildBody: {
		type: "rowOnColumn",
		narration: "Build table body",
		sourcePath: {
			rows: "$.data.data",
			columns: "$.data.columns"
		},
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-body'].children" },
		templateKey: {
			rowKey: "buildBodyTr",
			columnKey: "buildBodyCell"
		},
		func: "rowOnColumn"
	},
	buildFormField: {
		type: "single",
		narration: "Build form fields from columns",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'form-body'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFormField",
		func: "fromCollection"
	},
	buildSelectWithOptions: {
		type: "columnOnRow",
		narration: "Build selects with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildSelect",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildSelectOptions: {
		type: "single",
		narration: "Build select options",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildOptionsArray: {
		type: "single",
		narration: "Build options array",
		destinationPath: { jsonPath: "$.base" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildDataListWithOptions: {
		type: "columnOnRow",
		narration: "Build datalists with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildDataList",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildAccordionItems: {
		type: "single",
		narration: "Build accordion items from array",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildAccordionItem",
		func: "fromCollection"
	},
	buildCardBody: {
		type: "single",
		narration: "Build card body content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardBodyTemplate",
		func: "applyTemplate"
	},
	buildCardHeader: {
		type: "single",
		narration: "Build card header content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardHeaderTemplate",
		func: "applyTemplate"
	},
	buildCardFooter: {
		type: "single",
		narration: "Build card footer content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardFooterTemplate",
		func: "applyTemplate"
	},
	buildListItems: {
		type: "single",
		narration: "Build simple list items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListItemTemplate",
		func: "fromCollection"
	},
	buildListGroupItems: {
		type: "single",
		narration: "Build list-group items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListGroupItemTemplate",
		func: "fromCollection"
	},
	buildMenuItems: {
		type: "single",
		narration: "Build navigation menu items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuItemTemplate",
		func: "fromCollection"
	},
	buildMenuCards: {
		type: "single",
		narration: "Build menu cards grid",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuCardItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItems: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItemsResponsive: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplateResponsive",
		func: "fromCollection"
	},
	insertMenuById: {
		narration: "Insert the existing headerBase menu into #menu-slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes.id == 'menu-slot'].children"
		},
		sourcePath: null,
		templateKey: "headerBase",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'header-nav-list']"
	}
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/error.js
y = (e, t, n = {}) => {
	throw n.type === "multi" ? Error(`Invalid multi instruction "${e}" at step ${n.stepIndex + 1}: ${t}`) : Error(`Invalid single instruction "${e}": ${t}`);
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/func.js
tt = /* @__PURE__ */ new Set([
	null,
	"applyTemplate",
	"fromCollection",
	"rowOnColumn",
	"columnOnRow"
]), nt = (e, t, n) => {
	let r = (t) => y(e, t, n);
	(!t || typeof t != "object" || Array.isArray(t)) && r("expected an instruction object"), tt.has(t.func) || r(`unsupported or missing func "${t.func}"`);
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/destinationPath.js
rt = /* @__PURE__ */ new Set([
	"unshift",
	"push",
	"unshiftSerialToRows",
	"pushToRows"
]), it = (e, t, n) => {
	let r = (t) => y(e, t, n), i = t.destinationPath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("destinationPath must be an object"), (typeof i.jsonPath != "string" || i.jsonPath.trim().length === 0) && r("destinationPath.jsonPath must be a non-empty string"), t.func === null && !rt.has(i.action) && r(`unsupported or missing destinationPath.action "${i.action}"`);
}, at = {
	buildHeader: {
		tagName: "th",
		textContent: "${columnName}",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: { width: "${width}" }
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-column": "${columnName}",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{
				tagName: "span",
				textContent: "${columnName}"
			}, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				placeholder: "enter ${columnName}",
				name: "${columnName}",
				id: "${columnName}",
				list: "${columnName}",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		textContent: "${rowValue}",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		textContent: "${columnName}",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "${agg:count}",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		textContent: "${rowValue}",
		attributes: { value: "${rowValue}" }
	},
	buildSelect: {
		tagName: "select",
		attributes: {
			id: "${columnName}",
			name: "${columnName}",
			"data-name": "${columnName}",
			class: "form-select shadow-sm mb-3"
		},
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {
			id: "${columnName}",
			"data-name": "${columnName}"
		},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${columnName}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold text-capitalize"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "${columnName}",
				name: "${columnName}",
				placeholder: "Enter ${columnName}...",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				for: "${id}",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				placeholder: "${placeholder}",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: {
				class: "accordion-header",
				id: "heading-${id}"
			},
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"data-bs-target": "#collapse-${id}",
					"aria-expanded": "false",
					"aria-controls": "collapse-${id}"
				},
				textContent: "${title}"
			}]
		}, {
			tagName: "div",
			attributes: {
				id: "collapse-${id}",
				class: "accordion-collapse collapse",
				"aria-labelledby": "heading-${id}",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" },
				textContent: "${content}"
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				src: "${imageSrc}",
				alt: "${imageAlt}",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" },
			textContent: "${title}"
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" },
			textContent: "${text}"
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" },
		textContent: "${headerTitle}"
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" },
		textContent: "${footerText}"
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		},
		textContent: "${text}"
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{
			tagName: "span",
			textContent: "${text}"
		}, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" },
			textContent: "${badge}"
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: {
				class: "nav-link text-dark fw-medium",
				href: "${href}"
			},
			textContent: "${text}"
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" },
						textContent: "${title}"
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" },
						textContent: "${description}"
					},
					{
						tagName: "a",
						attributes: {
							class: "btn btn-outline-primary btn-sm mt-3",
							href: "${href}"
						},
						textContent: "${actionText}"
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}"
			}
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				multiple: "${multiple}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alpha: "${alpha}",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				colorspace: "${colorspace}",
				list: "${list}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				switch: "${switch}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				accept: "${accept}",
				capture: "${capture}",
				multiple: "${multiple}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alt: "${alt}",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				height: "${height}",
				src: "${src}",
				width: "${width}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				popovertarget: "${popovertarget}",
				popovertargetaction: "${popovertargetaction}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	buildHeaderNavItemTemplate: {
		tagName: "li",
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white text-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class}",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	},
	buildHeaderNavItemTemplateResponsive: {
		tagName: "li",
		attributes: { class: "nav-item" },
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white d-flex flex-row-reverse justify-content-between align-items-center gap-2 flex-lg-column text-lg-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class} me-0 me-lg-auto ms-auto mb-0 mb-lg-1",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	}
}, 
// node_modules/declarative-spec/src/v11/meta.js
ot = {
	name: "declarative-spec",
	version: "1.11.1"
}, 
// node_modules/declarative-spec/src/v11/register.js
st = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec = {
		meta: ot,
		data: e
	});
}, 
// node_modules/declarative-spec/src/v11/index.js
b = at;
st(at);
var ct = (e, t, n) => {
	let r = (t) => y(e, t, n), i = (e, t) => {
		typeof e == "string" && e.trim().length > 0 || r(`${t} must be a non-empty string`), b[e] === void 0 && r(`template was not found for ${t} "${e}"`);
	};
	if (t.func === "rowOnColumn" || t.func === "columnOnRow") {
		let e = t.templateKey;
		(!e || typeof e != "object" || Array.isArray(e)) && r("templateKey must contain rowKey and columnKey"), i(e.rowKey, "templateKey.rowKey"), i(e.columnKey, "templateKey.columnKey");
	} else i(t.templateKey, "templateKey");
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/sourcePath.js
lt = (e) => typeof e == "string" && e.trim().length > 0, ut = (e, t, n) => {
	let r = (t) => y(e, t, n);
	if (t.func === null) return;
	if (t.func === "applyTemplate" || t.func === "fromCollection") {
		lt(t.sourcePath) || r("sourcePath must be a non-empty string");
		return;
	}
	let i = t.sourcePath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("sourcePath must contain rows and columns paths"), lt(i.rows) && lt(i.columns) || r("sourcePath.rows and sourcePath.columns must be non-empty strings");
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/single/guard/index.js
dt = (e, t, n = { type: "single" }) => (nt(e, t, n), it(e, t, n), ct(e, t, n), ut(e, t, n), t), 
// node_modules/jsonpathly/dist/index.mjs
en = Object.defineProperty, tn = Object.getOwnPropertySymbols, nn = Object.prototype.hasOwnProperty, rn = Object.prototype.propertyIsEnumerable, an = Math.pow, on = (e, t, n) => t in e ? en(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, sn = (e, t) => {
	for (var n in t ||= {}) nn.call(t, n) && on(e, n, t[n]);
	if (tn) for (var n of tn(t)) rn.call(t, n) && on(e, n, t[n]);
	return e;
}, cn = class extends Error {
	constructor(e, t, n) {
		super(n), this.name = "JSONPathSyntaxError", this.line = e, this.charPositionInLine = t, this.msg = n;
	}
}, x = class extends Error {
	constructor() {
		super(...arguments), this.name = "JSONPathLimitError";
	}
}, S = () => void 0, ln = (e, t, n, r) => {
	if (r(), typeof e == "string" && typeof t == "string" && e.length === t.length && r(e.length), e === t) return !0;
	if (e === null || t === null || e === void 0 || t === void 0 || typeof e != typeof t || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e) && Array.isArray(t)) {
		let r = T(e);
		return r === T(t) && (n.push({
			x: e,
			y: t,
			keys: null,
			length: r,
			i: 0
		}), !0);
	}
	if (typeof e == "object" && typeof t == "object") {
		let i = w(e), a = w(t);
		return r(i.length + a.length), i.length === a.length && (n.push({
			x: e,
			y: t,
			keys: i,
			length: i.length,
			i: 0
		}), !0);
	}
	return !1;
}, un = (e, t, n = S) => {
	let r = [];
	if (!ln(e, t, r, n)) return !1;
	for (; r.length > 0;) {
		let e = r[r.length - 1];
		if (e.i >= e.length) r.pop();
		else if (e.keys === null) {
			let t = e.i++;
			if (!ln(dn(e.x, t), dn(e.y, t), r, n)) return !1;
		} else {
			let t = e.i++, i = e.keys[t], a = e.x, o = e.y;
			if (n(i.length), !C(o, i) || !C(a, i)) return !1;
			let s = a[i];
			if (!C(o, i) || !ln(s, o[i], r, n)) return !1;
		}
	}
	return !0;
}, C = (e, t) => Object.prototype.hasOwnProperty.call(e, t), dn = (e, t) => C(e, t) ? e[t] : void 0, er = 16383, tr = 1e3, w = (e) => {
	let t = Object.keys(e);
	for (let e of t) if (e.length > tr) throw new x(`Member name too long (maximum ${tr} characters)`);
	return t;
}, T = (e) => {
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 0xffffffff) throw TypeError("Invalid array length");
	return t;
}, nr = (e) => e instanceof RangeError && /call stack/i.test(e.message), E = (e) => Array.isArray(e), rr = (e) => e instanceof RangeError && /Invalid (string|array|typed array) length|maximum size exceeded/i.test(e.message), D = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && Object.getPrototypeOf(t) === null;
}, O = (e) => typeof e == "number", k = (e) => typeof e == "string", A = (e) => e !== void 0;
function ir(e) {
	if (!e || e.length === 0) return null;
	let t = null;
	for (let n = e.length - 1; n >= 0; n--) t = {
		type: "subscript",
		value: e[n],
		next: t
	};
	return t;
}
function ar(e, t, n) {
	return t.reduce((e, t) => n(e, t), e);
}
var or = class extends SyntaxError {
	constructor(e, t, n, r) {
		super(e), this.expected = t, this.found = n, this.location = r, this.name = "SyntaxError";
	}
	format(e) {
		let t = "Error: " + this.message;
		if (this.location) {
			let n = null, r = e.find((e) => e.source === this.location.source);
			r && (n = r.text.split(/\r\n|\n|\r/g));
			let i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
			if (n) {
				let e = this.location.end, r = "".padEnd(a.line.toString().length, " "), s = n[i.line - 1], c = (i.line === e.line ? e.column : s.length + 1) - i.column || 1;
				t += "\n --> " + o + "\n" + r + " |\n" + a.line + " | " + s + "\n" + r + " | " + "".padEnd(i.column - 1, " ") + "".padEnd(c, "^");
			} else t += "\n at " + o;
		}
		return t;
	}
	static buildMessage(e, t) {
		function n(e) {
			return e.codePointAt(0).toString(16).toUpperCase();
		}
		let r = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? /* @__PURE__ */ RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
		function i(e) {
			return r ? e.replace(r, (e) => "\\u{" + n(e) + "}") : e;
		}
		function a(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		function o(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		let s = {
			literal(e) {
				return "\"" + a(e.text) + "\"";
			},
			class(e) {
				let t = e.parts.map((e) => Array.isArray(e) ? o(e[0]) + "-" + o(e[1]) : o(e));
				return "[" + (e.inverted ? "^" : "") + t.join("") + "]" + (e.unicode ? "u" : "");
			},
			any() {
				return "any character";
			},
			end() {
				return "end of input";
			},
			other(e) {
				return e.description;
			}
		};
		function c(e) {
			return s[e.type](e);
		}
		return "Expected " + function(e) {
			let t = e.map(c);
			if (t.sort(), t.length > 0) {
				let e = 1;
				for (let n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[e] = t[n], e++);
				t.length = e;
			}
			switch (t.length) {
				case 1: return t[0];
				case 2: return t[0] + " or " + t[1];
				default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
			}
		}(e) + " but " + (t ? "\"" + a(t) + "\"" : "end of input") + " found.";
	}
};
function sr(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { jsonpath: lc }, a = lc, o = "length", s = "count", c = "match", l = "search", u = "value", d = "subsetof", f = "anyof", p = "noneof", m = "sizeof", ee = "size", h = "empty", te = "true", ne = "false", g = "null", re = /^[,\]]/, _ = /^[+\-]/, v = /^[*\/]/, ie = /^[a-zA-Z_]/, ae = /^[\x80-\uFFFF_]/, oe = /^[a-zA-Z0-9_]/, se = /^[0-9@$\-]/, ce = /^[^\/\\]/, le = /^[gimsuy]/, ue = /^[a-zA-Z_\x80-\uD7FF\uE000-\uFFFF]/, de = /^[\uD800-\uDBFF]/, et = /^[\uDC00-\uDFFF]/, y = /^[0-9]/, tt = /^[1-9]/, nt = /^[eE]/, rt = /^["\\]/, it = /^['\\]/, at = /^[ -\uD7FF\uE000-\uFFFF]/, ot = /^[dD]/, st = /^[89abAB]/, b = /^[c-fC-F]/, ct = /^[0-9a-fA-F]/, lt = /^[ \t\n\r]/, ut = V([",", "]"], !1, !1, !1), dt = B("length", !1), en = B("count", !1), tn = B("match", !1), nn = B("search", !1), rn = B("value", !1), an = V(["+", "-"], !1, !1, !1), on = V(["*", "/"], !1, !1, !1), sn = oc("string"), cn = V([
		["a", "z"],
		["A", "Z"],
		"_"
	], !1, !1, !1), x = V([["", "￿"], "_"], !1, !1, !1), S = V([
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		"_"
	], !1, !1, !1), ln = B("-", !1), un = V([
		["0", "9"],
		"@",
		"$",
		"-"
	], !1, !1, !1), C = B("$", !1), dn = B("@", !1), er = B("..", !1), tr = B(".", !1), w = B("*", !1), T = B("&&", !1), nr = B("||", !1), E = B("!", !1), rr = B("==", !1), D = B("!=", !1), O = B(">=", !1), k = B(">", !1), A = B("<=", !1), sr = B("<", !1), cr = B("=~", !1), lr = B("in", !1), j = B("nin", !1), ur = B("subsetof", !1), dr = B("anyof", !1), ei = B("noneof", !1), ti = B("sizeof", !1), ni = B("size", !1), ri = B("empty", !1), ii = B("true", !1), ai = B("false", !1), oi = B("null", !1), si = B("{", !1), ci = B("}", !1), li = B("[", !1), ui = B("]", !1), di = B(":", !1), ea = B(",", !1), ta = B("(", !1), na = B(")", !1), ra = B("?", !1), ia = oc("regex"), M = B("/", !1), aa = V(["/", "\\"], !0, !1, !1), N = B("\\", !1), oa = { type: "any" }, sa = V([
		"g",
		"i",
		"m",
		"s",
		"u",
		"y"
	], !1, !1, !1), ca = V([
		["a", "z"],
		["A", "Z"],
		"_",
		["", "퟿"],
		["", "￿"]
	], !1, !1, !1), la = V([["\ud800", "\udbff"]], !1, !1, !1), ua = V([["\udc00", "\udfff"]], !1, !1, !1), P = V([["0", "9"]], !1, !1, !1), da = oc("number"), eo = B("0", !1), to = V([["1", "9"]], !1, !1, !1), no = oc("integer"), ro = V(["e", "E"], !1, !1, !1), io = B("\"", !1), ao = B("'", !1), oo = V(["\"", "\\"], !1, !1, !1), so = V(["'", "\\"], !1, !1, !1), co = V([[" ", "퟿"], ["", "￿"]], !1, !1, !1), lo = B("b", !1), uo = B("f", !1), es = B("n", !1), ts = B("r", !1), ns = B("t", !1), rs = B("u", !1), is = V(["d", "D"], !1, !1, !1), as = V([
		"8",
		"9",
		"a",
		"b",
		"A",
		"B"
	], !1, !1, !1), os = B("\\u", !1), ss = V([["c", "f"], ["C", "F"]], !1, !1, !1), cs = V([
		["0", "9"],
		["a", "f"],
		["A", "F"]
	], !1, !1, !1), ls = V([
		" ",
		"	",
		"\n",
		"\r"
	], !1, !1, !1);
	function us(e) {
		return "/" + e.map((e) => Array.isArray(e) ? e.join("") : e).join("") + "/";
	}
	function ds(e) {
		return e.join("");
	}
	let F = t.peg$currPos | 0, I = F, L = [{
		line: 1,
		column: 1
	}], R = F, ec = t.peg$maxFailExpected || [], z = t.peg$silentFails | 0, tc = /* @__PURE__ */ new Map(), nc;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function rc() {
		return e.substring(I, F);
	}
	function ic(e, t) {
		throw t = t === void 0 ? cc(I, F) : t, function(e, t) {
			return new or(e, null, null, t);
		}(e, t);
	}
	function ac(t = F) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function B(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function V(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function oc(e) {
		return {
			type: "other",
			description: e
		};
	}
	function sc(t) {
		let n = L[t], r;
		if (n) return n;
		if (t >= L.length) r = L.length - 1;
		else for (r = t; !L[--r];);
		for (n = L[r], n = {
			line: n.line,
			column: n.column
		}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
		return L[t] = n, n;
	}
	function cc(e, t, n) {
		let i = sc(e), a = sc(t), o = {
			source: r,
			start: {
				offset: e,
				line: i.line,
				column: i.column
			},
			end: {
				offset: t,
				line: a.line,
				column: a.column
			}
		};
		return n && r && typeof r.offset == "function" && (o.start = r.offset(o.start), o.end = r.offset(o.end)), o;
	}
	function H(e) {
		F < R || (F > R && (R = F, ec = []), ec.push(e));
	}
	function lc() {
		let t, r;
		return t = F, eu() === n ? (F = t, t = n) : (r = uc(), function() {
			let t, r;
			return t = F, z++, e.length > F ? (r = e.charAt(F), F++) : (r = n, z === 0 && H(oa)), z--, r === n ? t = void 0 : (F = t, t = n), t;
		}() === n ? (F = t, t = n) : (I = t, t = function(e) {
			return {
				type: "root",
				next: ir(e)
			};
		}(r))), t;
	}
	function uc() {
		let e, t, r, i, a;
		for (e = F, t = [], r = F, i = $(), (a = dc()) === n ? (F = r, r = n) : r = i = [i, a]; r !== n;) t.push(r), r = F, i = $(), (a = dc()) === n ? (F = r, r = n) : r = i = [i, a];
		return I = e, e = t = t.map((e) => e[1]);
	}
	function dc() {
		let t;
		return (t = function() {
			let t, r;
			return t = F, function() {
				let t;
				return e.substr(F, 2) === ".." ? (t = "..", F += 2) : (t = n, z === 0 && H(er)), t;
			}() === n || (r = function() {
				let e, t;
				return e = F, (t = tu()) !== n && (I = e, t = { type: "wildcard" }), (e = t) === n && (e = F, (t = dl()) !== n && (I = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), (e = t) === n && (e = F, (t = U()) !== n && (I = e, t = t), e = t)), e;
			}()) === n ? (F = t, t = n) : (I = t, t = function(e) {
				return {
					type: "dotdot",
					value: e
				};
			}(r)), t;
		}()) === n && (t = function() {
			let t, r, i;
			return t = F, (r = function() {
				let t;
				return e.charCodeAt(F) === 46 ? (t = ".", F++) : (t = n, z === 0 && H(tr)), t;
			}()) === n || (i = function() {
				let e, t;
				return e = F, (t = tu()) !== n && (I = e, t = { type: "wildcard" }), (e = t) === n && (e = F, (t = dl()) !== n && (I = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), e = t), e;
			}()) === n ? (F = t, t = n) : (I = t, t = function(e) {
				return {
					type: "dot",
					value: e
				};
			}(i)), t === n && (t = F, (r = U()) !== n && (I = t, r = r), t = r), t;
		}()), t;
	}
	function U() {
		let e, t;
		return e = F, su() === n ? (F = e, e = n) : ($(), (t = function() {
			let e, t, r, i, a, o, s, c;
			if (e = F, (t = cl()) !== n) {
				for (r = [], i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = cl()) === n ? (F = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = cl()) === n ? (F = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				I = e, e = function(e, t) {
					return t.length > 0 ? {
						type: "bracketExpression",
						value: {
							type: "unions",
							values: [e, ...t.map((e) => e[3])]
						}
					} : {
						type: e.type === "numericLiteral" || e.type === "stringLiteral" || e.type === "identifier" ? "bracketMember" : "bracketExpression",
						value: e
					};
				}(t, r);
			} else F = e, e = n;
			return e;
		}()) === n ? (F = e, e = n) : ($(), cu() === n ? (F = e, e = n) : (I = e, e = t))), e;
	}
	function W() {
		let e, t, r, i, a, o, s, c, l = F * 91 + 10, u = tc.get(l);
		if (u) return F = u.nextPos, u.result;
		if (e = F, (t = el()) !== n) {
			for (r = [], i = F, a = $(), (o = ru()) === n ? (F = i, i = n) : (s = $(), (c = el()) === n ? (F = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = F, a = $(), (o = ru()) === n ? (F = i, i = n) : (s = $(), (c = el()) === n ? (F = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			I = e, e = function(e, t) {
				return ar(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "or",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else F = e, e = n;
		return tc.set(l, {
			nextPos: F,
			result: e
		}), e;
	}
	function el() {
		let e, t, r, i, a, o, s, c;
		if (e = F, (t = G()) !== n) {
			for (r = [], i = F, a = $(), (o = nu()) === n ? (F = i, i = n) : (s = $(), (c = G()) === n ? (F = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = F, a = $(), (o = nu()) === n ? (F = i, i = n) : (s = $(), (c = G()) === n ? (F = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			I = e, e = function(e, t) {
				return ar(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "and",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else F = e, e = n;
		return e;
	}
	function G() {
		let t, r, i;
		return t = F, iu() === n ? (F = t, t = n) : ($(), (r = lu()) === n ? (F = t, t = n) : ($(), (i = W()) === n ? (F = t, t = n) : ($(), uu() === n ? (F = t, t = n) : (I = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(i))))), t === n && (t = F, iu() === n ? (F = t, t = n) : ($(), (r = tl()) === n ? (F = t, t = n) : (I = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(r))), t === n && (t = function() {
			let t, r, i, a, o;
			return t = F, (r = il()) === n ? (F = t, t = n) : (i = F, a = $(), (o = function() {
				let t, r, i;
				return t = F, (r = function() {
					let t, r;
					return t = F, (r = function() {
						let t;
						return e.substr(F, 2) === "==" ? (t = "==", F += 2) : (t = n, z === 0 && H(rr)), t;
					}()) !== n && (I = t, r = "eq"), (t = r) === n && (t = F, (r = function() {
						let t;
						return e.substr(F, 2) === "!=" ? (t = "!=", F += 2) : (t = n, z === 0 && H(D)), t;
					}()) !== n && (I = t, r = "ne"), (t = r) === n && (t = F, (r = function() {
						let t;
						return e.substr(F, 2) === "<=" ? (t = "<=", F += 2) : (t = n, z === 0 && H(A)), t;
					}()) !== n && (I = t, r = "le"), (t = r) === n && (t = F, (r = function() {
						let t;
						return e.charCodeAt(F) === 60 ? (t = "<", F++) : (t = n, z === 0 && H(sr)), t;
					}()) !== n && (I = t, r = "lt"), (t = r) === n && (t = F, (r = function() {
						let t;
						return e.substr(F, 2) === ">=" ? (t = ">=", F += 2) : (t = n, z === 0 && H(O)), t;
					}()) !== n && (I = t, r = "ge"), (t = r) === n && (t = F, (r = function() {
						let t;
						return e.charCodeAt(F) === 62 ? (t = ">", F++) : (t = n, z === 0 && H(k)), t;
					}()) !== n && (I = t, r = "gt"), (t = r) === n && (t = F, (r = function() {
						let t, r, i, a;
						return t = F, e.substr(F, 2) === "in" ? (r = "in", F += 2) : (r = n, z === 0 && H(lr)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (I = t, r = "in"), (t = r) === n && (t = F, (r = function() {
						let t, r, i, a;
						return t = F, e.substr(F, 3) === "nin" ? (r = "nin", F += 3) : (r = n, z === 0 && H(j)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (I = t, r = "nin"), (t = r) === n && (t = F, (r = function() {
						let t, r, i, a;
						return t = F, e.substr(F, 8) === d ? (r = d, F += 8) : (r = n, z === 0 && H(ur)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (I = t, r = "subsetof"), (t = r) === n && (t = F, (r = function() {
						let t, r, i, a;
						return t = F, e.substr(F, 5) === f ? (r = f, F += 5) : (r = n, z === 0 && H(dr)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (I = t, r = "anyof"), (t = r) === n && (t = F, (r = function() {
						let t, r, i, a;
						return t = F, e.substr(F, 6) === p ? (r = p, F += 6) : (r = n, z === 0 && H(ei)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (I = t, r = "noneof"), (t = r) === n && (t = F, (r = function() {
						let t, r, i, a;
						return t = F, e.substr(F, 6) === m ? (r = m, F += 6) : (r = n, z === 0 && H(ti)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (I = t, r = "sizeof"), (t = r) === n && (t = F, (r = function() {
						let t, r, i, a;
						return t = F, e.substr(F, 4) === ee ? (r = ee, F += 4) : (r = n, z === 0 && H(ni)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (I = t, r = "size"), t = r)))))))))))), t;
				}()) === n ? (F = t, t = n) : ($(), (i = il()) === n ? (F = t, t = n) : (I = t, t = function(e, t) {
					return {
						operator: e,
						right: t
					};
				}(r, i))), t === n && (t = F, (r = function() {
					let t;
					return e.substr(F, 2) === "=~" ? (t = "=~", F += 2) : (t = n, z === 0 && H(cr)), t;
				}()) === n ? (F = t, t = n) : ($(), (i = function() {
					let t, r, i;
					return t = F, (r = function() {
						let t, r, i, a, o, s;
						if (z++, t = F, e.charCodeAt(F) === 47 ? (r = "/", F++) : (r = n, z === 0 && H(M)), r !== n) {
							for (i = [], a = e.charAt(F), ce.test(a) ? F++ : (a = n, z === 0 && H(aa)), a === n && (a = F, e.charCodeAt(F) === 92 ? (o = "\\", F++) : (o = n, z === 0 && H(N)), o === n ? (F = a, a = n) : (e.length > F ? (s = e.charAt(F), F++) : (s = n, z === 0 && H(oa)), s === n ? (F = a, a = n) : a = o = [o, s])); a !== n;) i.push(a), a = e.charAt(F), ce.test(a) ? F++ : (a = n, z === 0 && H(aa)), a === n && (a = F, e.charCodeAt(F) === 92 ? (o = "\\", F++) : (o = n, z === 0 && H(N)), o === n ? (F = a, a = n) : (e.length > F ? (s = e.charAt(F), F++) : (s = n, z === 0 && H(oa)), s === n ? (F = a, a = n) : a = o = [o, s]));
							e.charCodeAt(F) === 47 ? (a = "/", F++) : (a = n, z === 0 && H(M)), a === n ? (F = t, t = n) : (I = t, t = us(i));
						} else F = t, t = n;
						return z--, t === n && (r = n, z === 0 && H(ia)), t;
					}()) === n ? (F = t, t = n) : (i = function() {
						let t, r, i;
						for (t = F, r = [], i = e.charAt(F), le.test(i) ? F++ : (i = n, z === 0 && H(sa)); i !== n;) r.push(i), i = e.charAt(F), le.test(i) ? F++ : (i = n, z === 0 && H(sa));
						return I = t, t = r = ds(r);
					}(), I = t, t = function(e, t) {
						return {
							type: "value",
							subtype: "regex",
							value: e,
							opts: t || ""
						};
					}(r, i)), t;
				}()) === n ? (F = t, t = n) : (I = t, t = function(e) {
					return {
						operator: "reg",
						right: e
					};
				}(i))), t === n && (t = F, (r = function() {
					let t, r, i, a;
					return t = F, e.substr(F, 5) === h ? (r = h, F += 5) : (r = n, z === 0 && H(ri)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
				}()) !== n && (I = t, r = { operator: "empty" }), t = r)), t;
			}()) === n ? (F = i, i = n) : i = a = [a, o], i === n && (i = null), I = F, a = function(e, t) {
				return t !== null || e.type === "root" || e.type === "current" || e.type === "functionCall" || e.type === "value" && (e.subtype === "boolean" || e.subtype === "null");
			}(r, i), (a = a ? void 0 : n) === n ? (F = t, t = n) : (I = t, t = function(e, t) {
				if (t === null) return e;
				let n = t[1];
				return n.operator === "reg" ? {
					type: "comparator",
					operator: "reg",
					left: e,
					right: n.right
				} : n.operator === "empty" ? {
					type: "comparator",
					operator: "empty",
					left: e,
					right: null
				} : {
					type: "comparator",
					operator: n.operator,
					left: e,
					right: n.right
				};
			}(r, i))), t === n && (t = tl()), t;
		}())), t;
	}
	function tl() {
		let e, t, r;
		return e = F, (t = lu()) === n ? (F = e, e = n) : ($(), (r = W()) === n ? (F = e, e = n) : ($(), uu() === n ? (F = e, e = n) : (I = e, e = function(e) {
			return {
				type: "groupExpression",
				value: e
			};
		}(r)))), e === n && (e = nl()) === n && (e = sl()) === n && (e = F, (t = au()) !== n && (I = e, t = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (e = t) === n && (e = F, (t = J()) !== n && (I = e, t = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (e = t) === n && (e = F, (t = ou()) !== n && (I = e, t = {
			type: "value",
			value: null,
			subtype: "null"
		}), e = t))), e;
	}
	function nl() {
		let t, r, i;
		return t = F, (r = function() {
			let t, r;
			return t = F, e.substr(F, 6) === o ? (r = o, F += 6) : (r = n, z === 0 && H(dt)), r !== n && (I = t, r = "length"), (t = r) === n && (t = F, e.substr(F, 5) === s ? (r = s, F += 5) : (r = n, z === 0 && H(en)), r !== n && (I = t, r = "count"), (t = r) === n && (t = F, e.substr(F, 5) === c ? (r = c, F += 5) : (r = n, z === 0 && H(tn)), r !== n && (I = t, r = "match"), (t = r) === n && (t = F, e.substr(F, 6) === l ? (r = l, F += 6) : (r = n, z === 0 && H(nn)), r !== n && (I = t, r = "search"), (t = r) === n && (t = F, e.substr(F, 5) === u ? (r = u, F += 5) : (r = n, z === 0 && H(rn)), r !== n && (I = t, r = "value"), t = r)))), t;
		}()) === n || lu() === n ? (F = t, t = n) : ($(), (i = function() {
			let e, t, r, i, a, o, s, c;
			if (e = F, (t = rl()) !== n) {
				for (r = [], i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = rl()) === n ? (F = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = rl()) === n ? (F = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				I = e, e = function(e, t) {
					return [e, ...t.map((e) => e[3])];
				}(t, r);
			} else F = e, e = n;
			return e;
		}()) === n && (i = null), $(), uu() === n ? (F = t, t = n) : (I = t, t = function(e, t) {
			return {
				type: "functionCall",
				name: e,
				args: t || []
			};
		}(r, i))), t;
	}
	function rl() {
		let e;
		return (e = il()) === n && (e = ll()), e;
	}
	function il() {
		let t, r, i, a, o, s, c, l, u = F * 91 + 21, d = tc.get(u);
		if (d) return F = d.nextPos, d.result;
		if (t = F, (r = al()) !== n) {
			for (i = [], a = F, o = $(), s = e.charAt(F), _.test(s) ? F++ : (s = n, z === 0 && H(an)), s === n ? (F = a, a = n) : (c = $(), (l = al()) === n ? (F = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = F, o = $(), s = e.charAt(F), _.test(s) ? F++ : (s = n, z === 0 && H(an)), s === n ? (F = a, a = n) : (c = $(), (l = al()) === n ? (F = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			I = t, t = function(e, t) {
				return t.length === 0 ? e : ar(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "+" ? "plus" : "minus",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else F = t, t = n;
		return tc.set(u, {
			nextPos: F,
			result: t
		}), t;
	}
	function al() {
		let t, r, i, a, o, s, c, l;
		if (t = F, (r = ol()) !== n) {
			for (i = [], a = F, o = $(), s = e.charAt(F), v.test(s) ? F++ : (s = n, z === 0 && H(on)), s === n ? (F = a, a = n) : (c = $(), (l = ol()) === n ? (F = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = F, o = $(), s = e.charAt(F), v.test(s) ? F++ : (s = n, z === 0 && H(on)), s === n ? (F = a, a = n) : (c = $(), (l = ol()) === n ? (F = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			I = t, t = function(e, t) {
				return t.length === 0 ? e : ar(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "*" ? "multi" : "div",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else F = t, t = n;
		return t;
	}
	function ol() {
		let e, t;
		return e = F, lu() === n ? (F = e, e = n) : ($(), (t = il()) === n ? (F = e, e = n) : ($(), uu() === n ? (F = e, e = n) : (I = e, e = function(e) {
			return {
				type: "groupOperation",
				value: e
			};
		}(t)))), e === n && (e = nl()) === n && (e = K()) === n && (e = sl()), e;
	}
	function sl() {
		let t, r;
		return t = F, eu() === n || (r = uc()) === n ? (F = t, t = n) : (I = t, t = function(e) {
			return {
				type: "root",
				next: ir(e)
			};
		}(r)), t === n && (t = F, function() {
			let t;
			return e.charCodeAt(F) === 64 ? (t = "@", F++) : (t = n, z === 0 && H(dn)), t;
		}() === n || (r = uc()) === n ? (F = t, t = n) : (I = t, t = function(e) {
			return {
				type: "current",
				next: ir(e)
			};
		}(r))), t;
	}
	function cl() {
		let t, r;
		return (t = function() {
			let t, r, i, a, o, s, c;
			return t = F, du() === n ? (F = t, t = n) : ($(), (r = lu()) === n ? (F = t, t = n) : ($(), (i = W()) === n ? (F = t, t = n) : ($(), uu() === n ? (F = t, t = n) : (a = F, z++, o = F, s = $(), c = e.charAt(F), re.test(c) ? F++ : (c = n, z === 0 && H(ut)), c === n ? (F = o, o = n) : o = s = [s, c], z--, o === n ? a = n : (F = a, a = void 0), a === n ? (F = t, t = n) : (I = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(i)))))), t === n && (t = F, du() === n ? (F = t, t = n) : ($(), (r = W()) === n ? (F = t, t = n) : (I = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(r)))), t;
		}()) === n && (t = function() {
			let e, t, r, i, a, o, s, c, l;
			return t = e = F, (r = nd()) === n ? (F = t, t = n) : (i = $(), t = r = [r, i]), t === n && (t = null), (r = Y()) === n ? (F = e, e = n) : (i = $(), a = F, (o = nd()) === n ? (F = a, a = n) : (s = $(), a = o = [o, s]), a === n && (a = null), o = F, (s = Y()) === n ? (F = o, o = n) : (c = $(), (l = nd()) === n && (l = null), o = s = [
				s,
				c,
				l
			]), o === n && (o = null), I = e, e = function(e, t, n) {
				return {
					type: "slices",
					start: e === null ? null : e[0],
					end: t === null ? null : t[0],
					step: n ? n[2] === null ? null : n[2] : null
				};
			}(t, a, o)), e;
		}()) === n && (t = F, (r = tu()) !== n && (I = t, r = { type: "wildcard" }), (t = r) === n && (t = F, (r = nd()) !== n && (I = t, r = function(e) {
			return {
				type: "numericLiteral",
				value: e
			};
		}(r)), (t = r) === n && (t = F, (r = rd()) !== n && (I = t, r = function(e) {
			return {
				type: "stringLiteral",
				value: cd(e)
			};
		}(r)), (t = r) === n && (t = F, (r = function() {
			let t, r, i, a, o, s;
			if (i = r = t = F, a = e.charAt(F), ie.test(a) ? F++ : (a = n, z === 0 && H(cn)), a !== n) {
				for (o = [], s = ul(); s !== n;) o.push(s), s = ul();
				i = a = [a, o];
			} else F = i, i = n;
			if ((r = i === n ? i : e.substring(r, F)) !== n && (I = t, r = function(e) {
				return cd(e);
			}(r)), (t = r) === n) {
				if (r = t = F, i = [], a = e.charAt(F), ae.test(a) ? F++ : (a = n, z === 0 && H(x)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(F), ae.test(a) ? F++ : (a = n, z === 0 && H(x));
				else i = n;
				(r = i === n ? i : e.substring(r, F)) !== n && (I = t, r = function(e) {
					return cd(e);
				}(r)), (t = r) === n && (t = F, (r = au()) !== n && (I = t, r = "true"), (t = r) === n && (t = F, (r = J()) !== n && (I = t, r = "false"), (t = r) === n && (t = F, (r = ou()) !== n && (I = t, r = "null"), t = r)));
			}
			return t;
		}()) !== n && (I = t, r = function(e) {
			return {
				type: "identifier",
				value: e
			};
		}(r)), t = r)))), t;
	}
	function K() {
		let t, r;
		return t = F, (r = ll()) !== n && (I = t, r = function(e) {
			return {
				type: "value",
				subtype: "string",
				value: e
			};
		}(r)), (t = r) === n && (t = F, (r = function() {
			let t, r, i, a, o, s;
			if (z++, t = F, e.charCodeAt(F) === 45 ? (r = "-", F++) : (r = n, z === 0 && H(ln)), r === n && (r = null), function() {
				let t, r, i, a;
				if (e.charCodeAt(F) === 48 ? (t = "0", F++) : (t = n, z === 0 && H(eo)), t === n) {
					if (t = F, r = e.charAt(F), tt.test(r) ? F++ : (r = n, z === 0 && H(to)), r !== n) {
						for (i = [], a = e.charAt(F), y.test(a) ? F++ : (a = n, z === 0 && H(P)); a !== n;) i.push(a), a = e.charAt(F), y.test(a) ? F++ : (a = n, z === 0 && H(P));
						t = r = [r, i];
					} else F = t, t = n;
				}
				return t;
			}() !== n) {
				if (i = F, e.charCodeAt(F) === 46 ? (a = ".", F++) : (a = n, z === 0 && H(tr)), a !== n) {
					if (o = [], s = e.charAt(F), y.test(s) ? F++ : (s = n, z === 0 && H(P)), s !== n) for (; s !== n;) o.push(s), s = e.charAt(F), y.test(s) ? F++ : (s = n, z === 0 && H(P));
					else o = n;
					o === n ? (F = i, i = n) : i = a = [a, o];
				} else F = i, i = n;
				i === n && (i = null), (a = function() {
					let t, r, i, a, o;
					if (t = F, r = e.charAt(F), nt.test(r) ? F++ : (r = n, z === 0 && H(ro)), r !== n) {
						if (i = e.charAt(F), _.test(i) ? F++ : (i = n, z === 0 && H(an)), i === n && (i = null), a = [], o = e.charAt(F), y.test(o) ? F++ : (o = n, z === 0 && H(P)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(F), y.test(o) ? F++ : (o = n, z === 0 && H(P));
						else a = n;
						a === n ? (F = t, t = n) : t = r = [
							r,
							i,
							a
						];
					} else F = t, t = n;
					return t;
				}()) === n && (a = null), I = t, t = function(e, t) {
					let n = parseFloat(rc());
					return !e && !t && (n < -0x1fffffffffffff || n > 0x1fffffffffffff) && ic("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), n;
				}(i, a);
			} else F = t, t = n;
			return z--, t === n && (r = n, z === 0 && H(da)), t;
		}()) !== n && (I = t, r = function(e) {
			return {
				type: "value",
				subtype: "number",
				value: e
			};
		}(r)), (t = r) === n && (t = function() {
			let t, r;
			return t = F, function() {
				let t;
				return e.charCodeAt(F) === 123 ? (t = "{", F++) : (t = n, z === 0 && H(si)), t;
			}() === n ? (F = t, t = n) : ($(), (r = function() {
				let e, t, r, i, a, o, s, c;
				if (e = F, (t = q()) !== n) {
					for (r = [], i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = q()) === n ? (F = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = q()) === n ? (F = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					I = e, e = function(e, t) {
						return [e, ...t.map((e) => e[3])];
					}(t, r);
				} else F = e, e = n;
				return e;
			}()) === n && (r = null), $(), function() {
				let t;
				return e.charCodeAt(F) === 125 ? (t = "}", F++) : (t = n, z === 0 && H(ci)), t;
			}() === n ? (F = t, t = n) : (I = t, t = function(e) {
				for (let [t] of e || []) cd(t);
				return {
					type: "value",
					subtype: "object",
					value: Object.fromEntries(e || [])
				};
			}(r))), t;
		}()) === n && (t = function() {
			let e, t;
			return e = F, su() === n ? (F = e, e = n) : ($(), (t = function() {
				let e, t, r, i, a, o, s, c;
				if (e = F, (t = K()) !== n) {
					for (r = [], i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = K()) === n ? (F = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = F, a = $(), (o = X()) === n ? (F = i, i = n) : (s = $(), (c = K()) === n ? (F = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					I = e, e = function(e, t) {
						return [e.value, ...t.map((e) => e[3].value)];
					}(t, r);
				} else F = e, e = n;
				return e;
			}()) === n && (t = null), $(), cu() === n ? (F = e, e = n) : (I = e, e = function(e) {
				return {
					type: "value",
					subtype: "array",
					value: e || []
				};
			}(t))), e;
		}()) === n && (t = F, (r = au()) !== n && (I = t, r = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (t = r) === n && (t = F, (r = J()) !== n && (I = t, r = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (t = r) === n && (t = F, (r = ou()) !== n && (I = t, r = {
			type: "value",
			value: null,
			subtype: "null"
		}), t = r)))), t;
	}
	function ll() {
		let e, t;
		return z++, e = F, (t = rd()) !== n && (I = e, t = t), e = t, z--, e === n && (t = n, z === 0 && H(sn)), e;
	}
	function q() {
		let e, t, r;
		return e = F, (t = rd()) === n ? (F = e, e = n) : ($(), Y() === n ? (F = e, e = n) : ($(), (r = K()) === n ? (F = e, e = n) : (I = e, e = function(e, t) {
			return [e, t.value];
		}(t, r)))), e;
	}
	function ul() {
		let t, r, i, a;
		return t = e.charAt(F), oe.test(t) ? F++ : (t = n, z === 0 && H(S)), t === n && (t = F, e.charCodeAt(F) === 45 ? (r = "-", F++) : (r = n, z === 0 && H(ln)), r === n ? (F = t, t = n) : (i = F, z++, a = e.charAt(F), se.test(a) ? F++ : (a = n, z === 0 && H(un)), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i])), t;
	}
	function dl() {
		let t, r;
		return t = F, (r = function() {
			let t, r, i, a, o;
			if (r = t = F, (i = ed()) !== n) {
				for (a = [], o = td(); o !== n;) a.push(o), o = td();
				r = i = [i, a];
			} else F = r, r = n;
			return t = r === n ? r : e.substring(t, F);
		}()) !== n && (I = t, r = function(e) {
			return cd(e);
		}(r)), (t = r) === n && (t = F, (r = au()) !== n && (I = t, r = "true"), (t = r) === n && (t = F, (r = J()) !== n && (I = t, r = "false"), (t = r) === n && (t = F, (r = ou()) !== n && (I = t, r = "null"), t = r))), t;
	}
	function eu() {
		let t;
		return e.charCodeAt(F) === 36 ? (t = "$", F++) : (t = n, z === 0 && H(C)), t;
	}
	function tu() {
		let t;
		return e.charCodeAt(F) === 42 ? (t = "*", F++) : (t = n, z === 0 && H(w)), t;
	}
	function nu() {
		let t;
		return e.substr(F, 2) === "&&" ? (t = "&&", F += 2) : (t = n, z === 0 && H(T)), t;
	}
	function ru() {
		let t;
		return e.substr(F, 2) === "||" ? (t = "||", F += 2) : (t = n, z === 0 && H(nr)), t;
	}
	function iu() {
		let t;
		return e.charCodeAt(F) === 33 ? (t = "!", F++) : (t = n, z === 0 && H(E)), t;
	}
	function au() {
		let t, r, i, a;
		return t = F, e.substr(F, 4) === te ? (r = te, F += 4) : (r = n, z === 0 && H(ii)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
	}
	function J() {
		let t, r, i, a;
		return t = F, e.substr(F, 5) === ne ? (r = ne, F += 5) : (r = n, z === 0 && H(ai)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
	}
	function ou() {
		let t, r, i, a;
		return t = F, e.substr(F, 4) === g ? (r = g, F += 4) : (r = n, z === 0 && H(oi)), r === n ? (F = t, t = n) : (i = F, z++, a = Q(), z--, a === n ? i = void 0 : (F = i, i = n), i === n ? (F = t, t = n) : t = r = [r, i]), t;
	}
	function su() {
		let t;
		return e.charCodeAt(F) === 91 ? (t = "[", F++) : (t = n, z === 0 && H(li)), t;
	}
	function cu() {
		let t;
		return e.charCodeAt(F) === 93 ? (t = "]", F++) : (t = n, z === 0 && H(ui)), t;
	}
	function Y() {
		let t;
		return e.charCodeAt(F) === 58 ? (t = ":", F++) : (t = n, z === 0 && H(di)), t;
	}
	function X() {
		let t;
		return e.charCodeAt(F) === 44 ? (t = ",", F++) : (t = n, z === 0 && H(ea)), t;
	}
	function lu() {
		let t;
		return e.charCodeAt(F) === 40 ? (t = "(", F++) : (t = n, z === 0 && H(ta)), t;
	}
	function uu() {
		let t;
		return e.charCodeAt(F) === 41 ? (t = ")", F++) : (t = n, z === 0 && H(na)), t;
	}
	function du() {
		let t;
		return e.charCodeAt(F) === 63 ? (t = "?", F++) : (t = n, z === 0 && H(ra)), t;
	}
	function ed() {
		let t, r, i;
		return t = e.charAt(F), ue.test(t) ? F++ : (t = n, z === 0 && H(ca)), t === n && (t = F, r = e.charAt(F), de.test(r) ? F++ : (r = n, z === 0 && H(la)), r === n ? (F = t, t = n) : (i = e.charAt(F), et.test(i) ? F++ : (i = n, z === 0 && H(ua)), i === n ? (F = t, t = n) : t = r = [r, i])), t;
	}
	function td() {
		let t;
		return (t = ed()) === n && (t = e.charAt(F), y.test(t) ? F++ : (t = n, z === 0 && H(P))), t;
	}
	function nd() {
		let t, r, i, a, o, s;
		if (z++, t = F, e.charCodeAt(F) === 48 ? (r = "0", F++) : (r = n, z === 0 && H(eo)), r === n) {
			if (r = F, e.charCodeAt(F) === 45 ? (i = "-", F++) : (i = n, z === 0 && H(ln)), i === n && (i = null), a = e.charAt(F), tt.test(a) ? F++ : (a = n, z === 0 && H(to)), a !== n) {
				for (o = [], s = e.charAt(F), y.test(s) ? F++ : (s = n, z === 0 && H(P)); s !== n;) o.push(s), s = e.charAt(F), y.test(s) ? F++ : (s = n, z === 0 && H(P));
				r = i = [
					i,
					a,
					o
				];
			} else F = r, r = n;
		}
		return r !== n && (I = t, r = function() {
			let e = parseInt(rc(), 10);
			return (e < -0x1fffffffffffff || e > 0x1fffffffffffff) && ic("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), e;
		}()), t = r, z--, t === n && (r = n, z === 0 && H(no)), t;
	}
	function rd() {
		let t, r, i, a;
		if (z++, t = F, e.charCodeAt(F) === 34 ? (r = "\"", F++) : (r = n, z === 0 && H(io)), r !== n) {
			for (i = [], a = id(); a !== n;) i.push(a), a = id();
			e.charCodeAt(F) === 34 ? (a = "\"", F++) : (a = n, z === 0 && H(io)), a === n ? (F = t, t = n) : (I = t, t = i.join(""));
		} else F = t, t = n;
		if (t === n) {
			if (t = F, e.charCodeAt(F) === 39 ? (r = "'", F++) : (r = n, z === 0 && H(ao)), r !== n) {
				for (i = [], a = ad(); a !== n;) i.push(a), a = ad();
				e.charCodeAt(F) === 39 ? (a = "'", F++) : (a = n, z === 0 && H(ao)), a === n ? (F = t, t = n) : (I = t, t = i.join(""));
			} else F = t, t = n;
		}
		return z--, t === n && (r = n, z === 0 && H(sn)), t;
	}
	function id() {
		let t, r, i;
		return r = t = F, z++, i = e.charAt(F), rt.test(i) ? F++ : (i = n, z === 0 && H(oo)), z--, i === n ? r = void 0 : (F = r, r = n), r === n || (i = od()) === n ? (F = t, t = n) : (I = t, t = i), t === n && (t = F, e.charCodeAt(F) === 92 ? (r = "\\", F++) : (r = n, z === 0 && H(N)), r === n ? (F = t, t = n) : (e.charCodeAt(F) === 34 ? (i = "\"", F++) : (i = n, z === 0 && H(io)), i === n ? (F = t, t = n) : (I = t, t = "\"")), t === n && (t = F, e.charCodeAt(F) === 92 ? (r = "\\", F++) : (r = n, z === 0 && H(N)), r === n || (i = sd()) === n ? (F = t, t = n) : (I = t, t = i))), t;
	}
	function ad() {
		let t, r, i;
		return r = t = F, z++, i = e.charAt(F), it.test(i) ? F++ : (i = n, z === 0 && H(so)), z--, i === n ? r = void 0 : (F = r, r = n), r === n || (i = od()) === n ? (F = t, t = n) : (I = t, t = i), t === n && (t = F, e.charCodeAt(F) === 92 ? (r = "\\", F++) : (r = n, z === 0 && H(N)), r === n ? (F = t, t = n) : (e.charCodeAt(F) === 39 ? (i = "'", F++) : (i = n, z === 0 && H(ao)), i === n ? (F = t, t = n) : (I = t, t = "'")), t === n && (t = F, e.charCodeAt(F) === 92 ? (r = "\\", F++) : (r = n, z === 0 && H(N)), r === n || (i = sd()) === n ? (F = t, t = n) : (I = t, t = i))), t;
	}
	function od() {
		let t, r, i, a;
		return t = e.charAt(F), at.test(t) ? F++ : (t = n, z === 0 && H(co)), t === n && (r = t = F, i = e.charAt(F), de.test(i) ? F++ : (i = n, z === 0 && H(la)), i === n ? (F = r, r = n) : (a = e.charAt(F), et.test(a) ? F++ : (a = n, z === 0 && H(ua)), a === n ? (F = r, r = n) : r = i = [i, a]), t = r === n ? r : e.substring(t, F)), t;
	}
	function sd() {
		let t, r, i, a, o, s, c, l, u, d;
		return t = F, e.charCodeAt(F) === 92 ? (r = "\\", F++) : (r = n, z === 0 && H(N)), r !== n && (I = t, r = "\\"), (t = r) === n && (t = F, e.charCodeAt(F) === 47 ? (r = "/", F++) : (r = n, z === 0 && H(M)), r !== n && (I = t, r = "/"), (t = r) === n && (t = F, e.charCodeAt(F) === 98 ? (r = "b", F++) : (r = n, z === 0 && H(lo)), r !== n && (I = t, r = "\b"), (t = r) === n && (t = F, e.charCodeAt(F) === 102 ? (r = "f", F++) : (r = n, z === 0 && H(uo)), r !== n && (I = t, r = "\f"), (t = r) === n && (t = F, e.charCodeAt(F) === 110 ? (r = "n", F++) : (r = n, z === 0 && H(es)), r !== n && (I = t, r = "\n"), (t = r) === n && (t = F, e.charCodeAt(F) === 114 ? (r = "r", F++) : (r = n, z === 0 && H(ts)), r !== n && (I = t, r = "\r"), (t = r) === n && (t = F, e.charCodeAt(F) === 116 ? (r = "t", F++) : (r = n, z === 0 && H(ns)), r !== n && (I = t, r = "	"), (t = r) === n && (t = F, e.charCodeAt(F) === 117 ? (r = "u", F++) : (r = n, z === 0 && H(rs)), r === n ? (F = t, t = n) : (a = i = F, o = e.charAt(F), ot.test(o) ? F++ : (o = n, z === 0 && H(is)), o === n ? (F = a, a = n) : (s = e.charAt(F), st.test(s) ? F++ : (s = n, z === 0 && H(as)), s === n || (c = Z()) === n || (l = Z()) === n ? (F = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		]), (i = a === n ? a : e.substring(i, F)) === n ? (F = t, t = n) : (e.substr(F, 2) === "\\u" ? (a = "\\u", F += 2) : (a = n, z === 0 && H(os)), a === n ? (F = t, t = n) : (s = o = F, c = e.charAt(F), ot.test(c) ? F++ : (c = n, z === 0 && H(is)), c === n ? (F = s, s = n) : (l = e.charAt(F), b.test(l) ? F++ : (l = n, z === 0 && H(ss)), l === n || (u = Z()) === n || (d = Z()) === n ? (F = s, s = n) : s = c = [
			c,
			l,
			u,
			d
		]), (o = s === n ? s : e.substring(o, F)) === n ? (F = t, t = n) : (I = t, t = function(e, t) {
			return String.fromCharCode(parseInt(e, 16), parseInt(t, 16));
		}(i, o))))), t === n && (t = F, e.charCodeAt(F) === 117 ? (r = "u", F++) : (r = n, z === 0 && H(rs)), r === n ? (F = t, t = n) : (a = i = F, (o = Z()) === n || (s = Z()) === n || (c = Z()) === n || (l = Z()) === n ? (F = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		], (i = a === n ? a : e.substring(i, F)) === n ? (F = t, t = n) : (I = F, a = function(e) {
			let t = parseInt(e, 16);
			return t >= 55296 && t <= 57343;
		}(i), (a = a ? n : void 0) === n ? (F = t, t = n) : (I = t, t = function(e) {
			return String.fromCharCode(parseInt(e, 16));
		}(i)))))))))))), t;
	}
	function Z() {
		let t;
		return t = e.charAt(F), ct.test(t) ? F++ : (t = n, z === 0 && H(cs)), t;
	}
	function Q() {
		let t;
		return t = e.charAt(F), oe.test(t) ? F++ : (t = n, z === 0 && H(S)), t;
	}
	function $() {
		let t, r;
		for (z++, t = [], r = e.charAt(F), lt.test(r) ? F++ : (r = n, z === 0 && H(ls)); r !== n;) t.push(r), r = e.charAt(F), lt.test(r) ? F++ : (r = n, z === 0 && H(ls));
		return z--, t;
	}
	function cd(e) {
		return e.length > 1e3 && ic("Member name too long (maximum 1000 characters)"), e;
	}
	nc = a();
	let ld = nc !== n && F === e.length;
	function ud() {
		throw nc !== n && F < e.length && H({ type: "end" }), function(e, t, n) {
			return new or(or.buildMessage(e, t), e, t, n);
		}(ec, R < e.length ? ac(R) : null, R < e.length ? cc(R, R + 1) : cc(R, R));
	}
	if (t.peg$library) return {
		peg$result: nc,
		peg$currPos: F,
		peg$FAILED: n,
		peg$maxFailExpected: ec,
		peg$maxFailPos: R,
		peg$success: ld,
		peg$throw: ld ? void 0 : ud
	};
	if (ld) return nc;
	ud();
}
var cr = /* @__PURE__ */ new Set([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge"
]), lr = {
	length: {
		args: ["value"],
		logical: !1
	},
	count: {
		args: ["nodes"],
		logical: !1
	},
	value: {
		args: ["nodes"],
		logical: !1
	},
	match: {
		args: ["value", "value"],
		logical: !0
	},
	search: {
		args: ["value", "value"],
		logical: !0
	}
}, j = (e) => {
	throw new cn(1, 1, e);
}, ur = (e) => e.type === "root" || e.type === "current", dr = (e) => {
	for (let t = e.next; t; t = t.next) {
		let e = t.value;
		if (e.type !== "bracketMember" && (e.type !== "dot" || e.value.type === "wildcard")) return !1;
	}
	return !0;
}, ei = /* @__PURE__ */ new Set([
	"(",
	")",
	"*",
	"+",
	"-",
	".",
	"?",
	"[",
	"\\",
	"]",
	"^",
	"n",
	"r",
	"t",
	"{",
	"|",
	"}"
]), ti = /* @__PURE__ */ new Set(/* @__PURE__ */ "L.Ll.Lm.Lo.Lt.Lu.M.Mc.Me.Mn.N.Nd.Nl.No.P.Pc.Pd.Pe.Pf.Pi.Po.Ps.Z.Zl.Zp.Zs.S.Sc.Sk.Sm.So.C.Cc.Cf.Cn.Co".split(".")), ni = (e) => e >= 55296 && e <= 56319, ri = (e) => e >= 56320 && e <= 57343, ii = (e) => e !== void 0 && e >= "0" && e <= "9", ai = (e, t) => {
	let n = e.charCodeAt(t);
	return ni(n) && ri(e.charCodeAt(t + 1)) ? {
		text: e.slice(t, t + 2),
		length: 2,
		code: (n - 55296) * 1024 + (e.charCodeAt(t + 1) - 56320) + 65536
	} : ni(n) || ri(n) ? null : {
		text: e[t],
		length: 1,
		code: n
	};
}, oi = (e, t) => {
	let n = e[t + 1];
	return n === void 0 || !ei.has(n) ? null : n === "n" ? {
		text: "\\n",
		length: 2,
		code: 10
	} : n === "r" ? {
		text: "\\r",
		length: 2,
		code: 13
	} : n === "t" ? {
		text: "\\t",
		length: 2,
		code: 9
	} : {
		text: "\\" + n,
		length: 2,
		code: n.charCodeAt(0)
	};
}, si = (e, t) => {
	if (e[t + 2] !== "{") return null;
	let n = e.indexOf("}", t + 3);
	if (n === -1 || n - (t + 3) > 2) return null;
	let r = e.slice(t + 3, n);
	return ti.has(r) ? {
		text: `\\${e[t + 1]}{${r}}`,
		length: n + 1 - t
	} : null;
}, ci = (e, t) => {
	let n = e[t];
	return n === "\\" ? oi(e, t) : n === void 0 || n === "-" || n === "[" || n === "]" ? null : ai(e, t);
}, li = (e, t) => {
	let n = t + 1, r = "[";
	e[n] === "^" && (r += "^", n++);
	let i = !0;
	for (;;) {
		let a = e[n];
		if (a === void 0) return null;
		if (a === "]") return i ? null : {
			text: r + "]",
			length: n + 1 - t
		};
		if (a === "-") {
			if (!i && e[n + 1] !== "]") return null;
			r += "-", n++, i = !1;
			continue;
		}
		if (i = !1, a === "\\" && (e[n + 1] === "p" || e[n + 1] === "P")) {
			let t = si(e, n);
			if (t === null) return null;
			r += t.text, n += t.length;
			continue;
		}
		let o = ci(e, n);
		if (o === null) return null;
		if (n += o.length, e[n] === "-" && e[n + 1] !== "]") {
			let t = ci(e, n + 1);
			if (t === null || t.code < o.code) return null;
			r += o.text + "-" + t.text, n += 1 + t.length;
		} else r += o.text;
	}
}, ui = (e, t) => {
	let n = t + 1, r = n;
	for (; ii(e[n]);) n++;
	if (n === r) return null;
	if (e[n] === ",") for (n++; ii(e[n]);) n++;
	return e[n] === "}" ? {
		text: e.slice(t, n + 1),
		length: n + 1 - t
	} : null;
}, di = (e) => {
	let t = "", n = 0, r = !1, i = 0;
	for (; i < e.length;) {
		let a = e[i];
		switch (a) {
			case "|":
				t += "|", r = !1, i++;
				continue;
			case "(":
				n++, t += "(", r = !1, i++;
				continue;
			case ")":
				if (n === 0) return null;
				n--, t += ")", r = !0, i++;
				continue;
			case "*":
			case "+":
			case "?":
				if (!r) return null;
				t += a, r = !1, i++;
				continue;
			case "{": {
				let n = r ? ui(e, i) : null;
				if (n === null) return null;
				t += n.text, r = !1, i += n.length;
				continue;
			}
			case ".":
				t += ".", i++;
				break;
			case "[": {
				let n = li(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
				break;
			}
			case "\\":
				if (e[i + 1] === "p" || e[i + 1] === "P") {
					let n = si(e, i);
					if (n === null) return null;
					t += n.text, i += n.length;
				} else {
					let n = oi(e, i);
					if (n === null) return null;
					t += n.text === "\\-" ? "-" : n.text, i += n.length;
				}
				break;
			case "]":
			case "}": return null;
			default: {
				let n = ai(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
			}
		}
		r = !0;
	}
	return n === 0 ? t : null;
}, ea = 1e3, ta = 1e3, na = 16, ra = /^[dgimsuy]*$/, ia = (e) => {
	let t = 0;
	for (let n = 0; n + 2 < e.length; n++) e[n] === "\\" && (e[n + 1] === "p" || e[n + 1] === "P") && e[n + 2] === "{" && t++;
	return t;
}, M = class extends Error {}, aa = 0, N = 1, oa = 2, sa = 3, ca = 4, la = 5, ua = an(2, 31) - 1, P = (e, t) => {
	let n = e.op.length, r = e.scratch ?? {
		clist: new Int32Array(n),
		nlist: new Int32Array(n),
		onList: new Int32Array(n),
		stack: new Int32Array(n),
		atomGen: new Int32Array(e.atoms.length),
		atomHit: new Uint8Array(e.atoms.length),
		gen: 0,
		step: 0
	};
	return e.scratch = void 0, (r.gen > ua - t - 2 || r.step > ua - t - 2) && (r.onList.fill(0), r.atomGen.fill(0), r.gen = 0, r.step = 0), r;
}, da = /* @__PURE__ */ new Set([
	"^",
	"$",
	"\\",
	".",
	"*",
	"+",
	"?",
	"(",
	")",
	"[",
	"]",
	"{",
	"}",
	"|",
	"/"
]), eo = /^\{(\d+)(?:,(\d*))?\}/, to = /^[0-9a-fA-F]{4}/, no = /^\(\?([ims]*)(?:-([ims]*))?:/, ro = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, io = class {
	constructor(e, t, n, r = !1) {
		this.src = e, this.unicode = t, this.iregexp = r, this.i = 0, this.mods = {
			i: n.includes("i"),
			m: n.includes("m"),
			s: n.includes("s")
		};
	}
	atom(e, t) {
		return {
			t: "atom",
			src: e,
			literal: t,
			mods: this.mods
		};
	}
	parse() {
		let e = this.parseAlt();
		if (this.i < this.src.length) throw new M("unexpected character");
		return e;
	}
	parseAlt() {
		let e = [this.parseSeq()];
		for (; this.src[this.i] === "|";) this.i++, e.push(this.parseSeq());
		return e.length === 1 ? e[0] : {
			t: "alt",
			alts: e
		};
	}
	parseSeq() {
		let e = [];
		for (; this.i < this.src.length && this.src[this.i] !== "|" && this.src[this.i] !== ")";) e.push(this.parseTerm());
		return e.length === 1 ? e[0] : {
			t: "cat",
			items: e
		};
	}
	parseTerm() {
		let e = this.src[this.i];
		return e === "^" ? (this.i++, {
			t: "bol",
			multiline: this.mods.m
		}) : e === "$" ? (this.i++, {
			t: "eol",
			multiline: this.mods.m
		}) : this.parseQuantifier(this.parseAtom());
	}
	parseAtom() {
		let { src: e } = this, t = this.i, n = e[t];
		if (n === "(") {
			let n = this.mods;
			if (e[t + 1] === "?") {
				let r = no.exec(e.slice(t, t + 12));
				if (!r) throw new M("lookaround or named group");
				let i = sn({}, n);
				for (let e of r[1]) i[e] = !0;
				for (let e of r[2] ?? "") i[e] = !1;
				this.mods = i, this.i = t + r[0].length;
			} else this.i = t + 1;
			let r = this.parseAlt();
			if (e[this.i] !== ")") throw new M("unclosed group");
			return this.i++, this.mods = n, r;
		}
		if (n === "[") {
			let n = t + 1;
			for (e[n] === "^" && n++; n < e.length && e[n] !== "]";) n += e[n] === "\\" ? 2 : 1;
			if (n >= e.length) throw new M("unclosed class");
			return this.i = n + 1, this.atom(e.slice(t, this.i));
		}
		if (n === ".") return this.i++, this.atom(this.iregexp ? "[^\\n\\r]" : ".");
		if (n === "\\") return !this.unicode && e[t + 1] === "c" && !/[a-zA-Z]/.test(e[t + 2] ?? "") ? (this.i = t + 1, this.atom("\\\\", "\\")) : (this.i = t + this.escapeLength(t), this.atom(e.slice(t, this.i)));
		if (n === "*" || n === "+" || n === "?" || n === ")") throw new M("nothing to repeat");
		let r = e.codePointAt(t), i = this.unicode && r > 65535 ? String.fromCodePoint(r) : n;
		return this.i = t + i.length, this.atom(da.has(i) ? `\\${i}` : i, i);
	}
	escapeLength(e) {
		let { src: t, unicode: n } = this, r = t[e + 1];
		if (r === void 0) throw new M("trailing backslash");
		if (r === "b" || r === "B") throw new M("word boundary");
		if (r >= "1" && r <= "9") throw new M("backreference");
		if (r === "0") {
			if (n) return 2;
			let r = 2;
			for (; r < 4 && /[0-7]/.test(t[e + r] ?? "");) r++;
			return r;
		}
		if (r === "c") return 3;
		if (r === "x" && /^[0-9a-fA-F]{2}/.test(t.slice(e + 2))) return 4;
		if (n && (r === "p" || r === "P" || r === "u") && t[e + 2] === "{") {
			let n = t.indexOf("}", e + 3);
			if (n === -1) throw new M("unclosed escape");
			return n - e + 1;
		}
		if (r === "u" && to.test(t.slice(e + 2))) {
			let r = parseInt(t.slice(e + 2, e + 6), 16);
			if (n && r >= 55296 && r <= 56319 && t.slice(e + 6, e + 8) === "\\u") {
				let n = t.slice(e + 8, e + 12);
				if (to.test(n) && parseInt(n, 16) >= 56320 && parseInt(n, 16) <= 57343) return 12;
			}
			return 6;
		}
		return 2;
	}
	parseQuantifier(e) {
		let { src: t } = this, n = t[this.i], r, i;
		if (n === "*") r = 0, i = 1e400, this.i++;
		else if (n === "+") r = 1, i = 1e400, this.i++;
		else if (n === "?") r = 0, i = 1, this.i++;
		else if (n === "{") {
			let n = eo.exec(t.slice(this.i));
			if (!n) return e;
			r = Number(n[1]), i = n[2] === void 0 ? r : n[2] === "" ? 1e400 : Number(n[2]), this.i += n[0].length;
		} else return e;
		if (t[this.i] === "?" && this.i++, r > ea || i !== 1e400 && i > ea) throw new M("repetition too large");
		return {
			t: "rep",
			node: e,
			min: r,
			max: i
		};
	}
}, ao = class {
	constructor(e) {
		this.unicode = e, this.op = [], this.x = [], this.y = [], this.atoms = [], this.atomIds = /* @__PURE__ */ new Map(), this.work = 0;
	}
	emit(e, t = 0, n = 0) {
		if (this.op.length >= ea) throw new M("pattern too large");
		return this.op.push(e), this.x.push(t), this.y.push(n), this.op.length - 1;
	}
	atomId(e) {
		let t = (e.mods.i ? "i" : "") + (e.mods.s ? "s" : "") + (this.unicode ? "u" : ""), n = `${t}/${e.src}`, r = this.atomIds.get(n);
		return r === void 0 && (r = this.atoms.length, this.atoms.push({
			re: RegExp(`^(?:${e.src})$`, t),
			literal: e.mods.i ? void 0 : e.literal
		}), this.atomIds.set(n, r)), r;
	}
	finish() {
		this.emit(la);
	}
	compile(e) {
		if (++this.work > 4 * ea) throw new M("pattern too large");
		switch (e.t) {
			case "atom":
				this.emit(aa, this.atomId(e));
				return;
			case "bol":
				this.emit(sa, +!!e.multiline);
				return;
			case "eol":
				this.emit(ca, +!!e.multiline);
				return;
			case "cat":
				for (let t of e.items) this.compile(t);
				return;
			case "alt": {
				let t = [];
				for (let n = 0; n < e.alts.length - 1; n++) {
					let r = this.emit(N);
					this.x[r] = r + 1, this.compile(e.alts[n]), t.push(this.emit(oa)), this.y[r] = this.op.length;
				}
				this.compile(e.alts[e.alts.length - 1]);
				for (let e of t) this.x[e] = this.op.length;
				return;
			}
			case "rep":
				for (let t = 0; t < e.min; t++) this.compile(e.node);
				if (e.max === 1e400) {
					let t = this.emit(N);
					this.x[t] = t + 1, this.compile(e.node), this.emit(oa, t), this.y[t] = this.op.length;
				} else {
					let t = [];
					for (let n = e.min; n < e.max; n++) {
						let n = this.emit(N);
						this.x[n] = n + 1, t.push(n), this.compile(e.node);
					}
					for (let e of t) this.y[e] = this.op.length;
				}
		}
	}
}, oo = (e, t, n) => {
	try {
		new RegExp(e, t);
		let r = t.includes("u"), i = new io(e, r, t, n).parse(), a = new ao(r);
		return a.compile(i), a.finish(), {
			op: a.op,
			x: a.x,
			y: a.y,
			atoms: a.atoms,
			unicode: r,
			sticky: t.includes("y")
		};
	} catch (e) {
		if (e instanceof RangeError) throw e;
		return null;
	}
}, so = (e, t, n, r) => {
	let { op: i, x: a, y: o, atoms: s, unicode: c, sticky: l } = e, u = n.regexWork ?? n, { clist: d, nlist: f } = r, p = 0, m = 0, { onList: ee, stack: h, atomGen: te, atomHit: ne } = r, g = r.gen, re = r.step;
	r.gen = g + t.length + 2, r.step = re + t.length + 2;
	let _ = 0, v = !1, ie = (e, n, r) => {
		let s = 0;
		h[s++] = r;
		let c = 0;
		for (; s > 0;) {
			let r = h[--s];
			if (ee[r] !== g) switch (ee[r] = g, ++c === 64 && (u(c), c = 0), i[r]) {
				case aa:
					e[n++] = r;
					break;
				case la: return u(c), v = !0, n;
				case oa:
					h[s++] = a[r];
					break;
				case N:
					h[s++] = o[r], h[s++] = a[r];
					break;
				case sa:
					(_ === 0 || a[r] === 1 && ro(t.charCodeAt(_ - 1))) && (h[s++] = r + 1);
					break;
				case ca: (_ === t.length || a[r] === 1 && ro(t.charCodeAt(_))) && (h[s++] = r + 1);
			}
		}
		return u(c), n;
	};
	if (g++, p = ie(d, 0, 0), v) return !0;
	for (; _ < t.length;) {
		if (p === 0 && l) return !1;
		let e = (c ? t.codePointAt(_) : t.charCodeAt(_)) > 65535 ? 2 : 1, n = t.slice(_, _ + e), r = re + _ + 1;
		g++, m = 0, _ += e;
		for (let e = 0; e < p; e++) {
			let t = d[e], i = a[t];
			if (te[i] !== r) {
				te[i] = r;
				let e = s[i];
				ne[i] = (e.literal === void 0 ? e.re.test(n) : e.literal === n) ? 1 : 0;
			}
			if (ne[i] === 1 && (m = ie(f, m, t + 1), v)) return !0;
		}
		if (!l && (m = ie(f, m, 0), v)) return !0;
		let i = d;
		d = f, f = i, p = m;
	}
	return !1;
}, co = (e, t, n) => {
	let r = P(e, t.length);
	try {
		return so(e, t, n, r);
	} finally {
		e.scratch = r;
	}
}, lo = 256, uo = /* @__PURE__ */ new Map(), es = 0, ts = (e, t, n, r, i = !1) => {
	if (e.length > ta || t.length > 7 || !ra.test(t)) return null;
	let a = `${t}/${+!!n}/${+!!i}`, o = uo.get(e)?.get(a);
	if (o !== void 0) return r(e.length), o;
	let s = Array.from(e).join(""), c = ia(s) > na ? null : oo(n ? `^(?:${s})$` : s, t, i);
	es >= lo && (uo.clear(), es = 0);
	let l = uo.get(s);
	return l === void 0 && uo.set(s, l = /* @__PURE__ */ new Map()), l.set(a, c), es++, r(s.length + (c === null ? 0 : c.op.length)), c;
}, ns = (e, t, n) => {
	var r;
	return (r = n.regexProgram) == null || r.call(n, e.op.length), co(e, t, n);
}, rs = class {
	constructor(e) {
		this.nodes = e;
	}
}, is = (e) => {
	let t = !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\\" && n + 1 < e.length) {
			let r = e[n + 1];
			if ((r === "b" || r === "B") && !t) return !0;
			n++;
		} else r === "[" && !t ? t = !0 : r === "]" && t && (t = !1);
	}
	return !1;
}, as = (e) => {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n === "\\") {
			let n = e[t + 1];
			if (n >= "1" && n <= "9") return !1;
			t++;
		} else if (n === "(" && e[t + 1] === "?") {
			let n = e[t + 2];
			if (n === "=" || n === "!") return !1;
			if (n === "<") {
				let n = e[t + 3];
				if (n === "=" || n === "!" || /[a-zA-Z]/.test(n ?? "")) return !1;
			}
		}
	}
	return !is(e);
}, os = 256, ss = /* @__PURE__ */ new Map(), cs = (e, t) => {
	let n = ss.get(e);
	return n === void 0 && (n = as(e), ss.size >= os && ss.clear(), ss.set(Array.from(e).join(""), n)), t(e.length), n;
}, ls = /* @__PURE__ */ new Map(), us = (e, t) => {
	let n = ls.get(e);
	return n === void 0 && ((n = di(e)) !== null && (n = Array.from(n).join("")), ls.size >= os && ls.clear(), ls.set(Array.from(e).join(""), n)), t(e.length), n;
}, ds = 256, F = (e, t, n, r, i, a, o = !1) => {
	let s = a === void 0 ? void 0 : i.regexSites, c = s?.get(a);
	if (c === void 0) {
		if (e.length > ta) c = null;
		else if (o) {
			let n = us(e, i);
			c = n === null ? null : ts(n, t, r, i, !0);
		} else c = cs(e, i) ? ts(e, t, r, i) : null;
		s !== void 0 && (s.size >= ds && s.clear(), s.set(a, c));
	}
	return c !== null && ns(c, n, i);
}, I = {
	length: (e, t) => {
		let n = e[0];
		if (k(n)) {
			t(n.length);
			let e = n.length;
			for (let t = 0; t < n.length - 1; t++) {
				let r = n.charCodeAt(t);
				if (r >= 55296 && r <= 56319) {
					let r = n.charCodeAt(t + 1);
					r >= 56320 && r <= 57343 && (e--, t++);
				}
			}
			return e;
		}
		if (E(n)) return T(n);
		if (D(n)) {
			let e = w(n);
			return t(e.length), e.length;
		}
	},
	count: (e) => e[0].nodes.length,
	match: (e, t, n) => {
		let r = e[0], i = e[1];
		return !k(r) || !k(i) ? !1 : F(i, "u", r, !0, t, n, !0);
	},
	search: (e, t, n) => {
		let r = e[0], i = e[1];
		return !k(r) || !k(i) ? !1 : F(i, "u", r, !1, t, n, !0);
	},
	value: (e) => {
		let { nodes: t } = e[0];
		return t.length === 1 ? t[0] : void 0;
	}
}, L = (e, t, n = S) => e === void 0 && t === void 0 || un(e, t, n), R = (e, t, n = S) => !un(e, t, n), ec = (e) => e >= 55296 && e <= 57343 ? e + 8192 : e >= 57344 ? e - 2048 : e, z = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charCodeAt(r), i = t.charCodeAt(r);
		if (n !== i) return ec(n) - ec(i);
	}
	return e.length - t.length;
}, tc = (e, t, n = S) => O(e) && O(t) ? e < t : k(e) && k(t) ? (n(Math.min(e.length, t.length)), z(e, t) < 0) : !1, nc = (e, t, n = S) => tc(e, t, n) || L(e, t, n), rc = (e, t, n = S) => O(e) && O(t) ? e > t : k(e) && k(t) ? (n(Math.min(e.length, t.length)), z(e, t) > 0) : !1, ic = (e, t, n = S) => rc(e, t, n) || L(e, t, n), ac = (e, t) => typeof e == "string" && typeof t == "string" && e.length === t.length ? e.length : 0, B = (e, t, n) => {
	let r = T(e);
	for (let i = 0; i < r; i++) {
		let r = dn(e, i);
		if (n(1 + ac(r, t)), r === t || r !== r && t !== t) return i;
	}
	return -1;
}, V = (e) => typeof e == "number" ? "n" + String(e) : typeof e == "string" ? "s" + e : e, oc = (e) => typeof e == "string" && e.length + 1 > er, sc = (e, t, n) => {
	let r = n?.get(e);
	if (r) return r;
	let i = {
		set: /* @__PURE__ */ new Set(),
		long: []
	}, a = T(e);
	for (let n = 0; n < a; n++) {
		let r = dn(e, n);
		t(1 + (typeof r == "string" ? r.length : 0)), oc(r) ? i.long.push(r) : i.set.add(V(r));
	}
	return n?.set(e, i), i;
}, cc = ({ set: e, long: t }, n, r) => {
	if (oc(n)) {
		for (let e of t) if (r(1 + ac(e, n)), e === n) return !0;
		return !1;
	}
	return e.size === 0 ? (r(), !1) : (r(1 + (typeof n == "string" ? 2 * n.length : 0)), e.has(V(n)));
}, H = (e, t, n) => {
	let r = T(e);
	for (let i = 0; i < r; i++) if (n(), C(e, i) && t(e[i])) return !0;
	return !1;
}, lc = {
	eq: L,
	ne: R,
	lt: tc,
	le: nc,
	gt: rc,
	ge: ic,
	in: (e, t, n = S) => E(t) ? B(t, e, n) !== -1 : !1,
	nin: (e, t, n = S) => E(t) ? B(t, e, n) === -1 : !1,
	subsetof: (e, t, n = S, r) => {
		if (!E(e) || !E(t)) return !1;
		let i = sc(t, n, r);
		return !H(e, (e) => !cc(i, e, n), n);
	},
	anyof: (e, t, n = S, r) => {
		if (!E(e) || !E(t)) return !1;
		let i = sc(t, n, r);
		return H(e, (e) => cc(i, e, n), n);
	},
	noneof: (e, t, n = S, r) => {
		if (!E(e) || !E(t)) return !1;
		let i = sc(t, n, r);
		return !H(e, (e) => cc(i, e, n), n);
	},
	sizeof: (e, t) => !E(e) && !k(e) || !E(t) && !k(t) ? !1 : (E(e) ? T(e) : e.length) === (E(t) ? T(t) : t.length),
	size: (e, t) => !E(e) && !k(e) || !O(t) ? !1 : (E(e) ? T(e) : e.length) === t
}, uc = (e, t, n, r = S, i) => !k(e) || !k(t) ? !1 : F(i !== void 0 && r.regexSites?.has(i) === !0 ? "" : t.slice(1, -1), n, e, !1, r, i), dc = (e) => e.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\x08/g, "\\b").replace(/\f/g, "\\f").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/[\x00-\x07\x0b\x0e-\x1f]/g, (e) => "\\u00" + e.charCodeAt(0).toString(16).padStart(2, "0")), U = (e, t) => e.concat(`[${t}]`), W = (e, t) => e < 0 ? t + e : e, el = (e, t) => {
	let n = T(e), r = W(t, n);
	return r >= 0 && r < n ? {
		exists: !0,
		value: C(e, r) ? e[r] : void 0,
		index: r
	} : { exists: !1 };
}, G = (e, t) => {
	for (let n of t) e.push(n);
}, tl = 1e6, nl = 100, rl = 1e6, il = 20, al = 1e4, ol = 1e4, sl = class {
	constructor(e) {
		this.weight = 0, this.nodes = 0, this.stringPositions = 0, this.done = !1, this.seen = /* @__PURE__ */ new Set(), this.frames = [], this.visit(e);
	}
	advance(e) {
		let t = this.nodes + e, { frames: n } = this;
		for (; n.length > 0 && this.nodes < t;) {
			let e = n[n.length - 1];
			if (e.i >= e.length) {
				n.pop();
				continue;
			}
			let t = e.i++;
			if (e.keys === null) {
				let n = e.container;
				if (e.indices !== null) {
					let r = Number(e.indices[t]);
					C(n, r) && this.visit(n[r]);
				} else if (C(n, t)) this.visit(n[t]);
				else if (++e.holes > ol) {
					let r = e.length, i = Object.getOwnPropertyNames(n).filter((e) => {
						let n = Number(e);
						return Number.isInteger(n) && n > t && n < r && String(n) === e;
					});
					e.indices = i, e.length = i.length, e.i = 0;
				}
			} else {
				let n = e.container, r = e.keys[t];
				if (!C(n, r)) continue;
				this.weight += r.length, this.visit(n[r]);
			}
		}
		n.length === 0 && (this.done = !0);
	}
	visit(e) {
		if (this.nodes++, this.weight += typeof e == "string" ? 1 + e.length : 1, typeof e == "string" && (this.stringPositions += 1 + e.length), typeof e == "object" && e && !this.seen.has(e)) {
			if (this.seen.add(e), E(e)) this.frames.push({
				container: e,
				keys: null,
				indices: null,
				length: T(e),
				i: 0,
				holes: 0
			});
			else if (D(e)) {
				let t = Object.keys(e);
				this.frames.push({
					container: e,
					keys: t,
					indices: null,
					length: t.length,
					i: 0,
					holes: 0
				});
			}
		}
	}
}, cl = class {
	constructor(e, t = {}) {
		this.steps = 0, this.largestRegexProgram = 0, this.regexSteps = 0, this.rootQueryCache = /* @__PURE__ */ new Map(), this.setCaches = /* @__PURE__ */ new Map(), this.siteSetCache = (e) => {
			let t = this.setCaches.get(e);
			return t === void 0 && (t = /* @__PURE__ */ new WeakMap(), this.setCaches.set(e, t)), t;
		}, this.canonicalNames = /* @__PURE__ */ new Map(), this.canonicalName = (e, t) => {
			let n = this.canonicalNames.get(e);
			return n === void 0 && (this.tick(t.length), n = Object.keys({ [t]: 0 })[0], this.canonicalNames.set(e, n), this.escapedNames.has(n) || this.escapedNames.set(n, dc(n))), n;
		}, this.escapedNames = /* @__PURE__ */ new Map(), this.formatStringLiteralPath = (e, t) => {
			let n = this.escapedNames.get(t);
			return n === void 0 && (this.tick(t.length), n = dc(t), this.escapedNames.set(t, n)), e.concat(`['${n}']`);
		}, this.forEachElement = (e, t) => {
			let n = T(e);
			for (let r = 0; r < n; r++) this.tick(), C(e, r) && t(e[r], r);
		}, this.retained = 0, this.retain = () => {
			if (!(++this.retained <= this.retainedLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new sl(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(al, Math.ceil((this.retained - this.retainedLimit) / il))), this.raiseLimits(e), this.retained <= this.retainedLimit) return;
					if (this.raiseLimits(e), this.retained <= this.retainedLimit) return;
				}
				throw new x(`Query retains more than ${this.retainedLimit} nodes`);
			}
		}, this.raiseLimits = (e) => {
			let t = Math.min(this.regexSteps, this.largestRegexProgram * e.stringPositions);
			this.stepLimit = Math.max(tl, nl * e.weight) + t, this.retainedLimit = Math.max(rl, il * e.nodes);
		}, this.tick = Object.assign((e = 1) => {
			if (this.steps += e, !(this.steps <= this.stepLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new sl(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(al, Math.ceil((this.steps - this.stepLimit) / nl))), this.raiseLimits(e), this.steps <= this.stepLimit) return;
					if (this.raiseLimits(e), this.steps <= this.stepLimit) return;
				}
				throw new x(`Query exceeded ${this.stepLimit} evaluation steps`);
			}
		}, {
			regexProgram: (e) => {
				this.largestRegexProgram = Math.max(this.largestRegexProgram, e);
			},
			regexWork: (e) => {
				this.regexSteps += e, this.tick(e);
			},
			regexSites: /* @__PURE__ */ new Map()
		}), this.readsCurrent = /* @__PURE__ */ new WeakMap(), this.invariantResults = /* @__PURE__ */ new Map(), this.isInvariant = (e) => (this.readsCurrent.has(e) || this.classify(e), !this.readsCurrent.get(e)), this.classify = (e) => {
			let t = this.readsCurrent, n = [], r = (e) => {
				if (typeof e != "object" || !e) return !1;
				let r = t.get(e);
				if (r !== void 0) return r;
				let i = e.type;
				if (i === "current") return t.set(e, !0), !0;
				if (i === "filterExpression" || i === "value") return t.set(e, !1), !1;
				let a = Object.values(e);
				n.push({
					node: e,
					children: a,
					i: 0,
					reads: !1
				});
			};
			for (r(e); n.length > 0;) {
				let e = n[n.length - 1];
				e.i < e.children.length ? r(e.children[e.i++]) === !0 && (e.reads = !0) : (t.set(e.node, e.reads), n.pop(), e.reads && n.length > 0 && (n[n.length - 1].reads = !0));
			}
		}, this.memoInvariant = (e, t) => {
			if (!this.isInvariant(e)) return t();
			if (this.invariantResults.has(e)) return this.invariantResults.get(e);
			let n = t();
			return this.invariantResults.set(e, n), n;
		}, this.handleRootQuery = (e, t) => {
			if (this.rootQueryCache.has(e)) return this.rootQueryCache.get(e);
			let n = this.handleSubscript(this.rootPayload, t);
			return this.rootQueryCache.set(e, n), n;
		}, this.handleIdentifier = (e, t) => this.selectMember(e, t), this.handleStringLiteral = (e, t) => this.selectMember(e, t), this.selectMember = ({ value: e, paths: t }, n) => {
			if (!D(e)) return;
			let r = this.canonicalName(n, n.value);
			if (C(e, r)) return {
				value: e[r],
				paths: this.formatStringLiteralPath(t, r)
			};
		}, this.handleWildcard = ({ value: e, paths: t }) => {
			if (E(e)) {
				let n = [];
				return this.forEachElement(e, (e, r) => {
					this.retain(), n.push({
						value: e,
						paths: U(t, r)
					});
				}), n;
			}
			if (D(e)) {
				let n = w(e);
				this.tick(n.length);
				let r = [];
				for (let i of n) C(e, i) && (this.retain(), r.push({
					value: e[i],
					paths: this.formatStringLiteralPath(t, i)
				}));
				return r;
			}
			return [];
		}, this.handleNumericLiteral = ({ value: e, paths: t }, n) => {
			if (!E(e)) return;
			let r = el(e, n.value);
			if (r.exists) return {
				value: r.value,
				paths: U(t, r.index)
			};
		}, this.handleDotNumericLiteral = ({ value: e, paths: t }, n) => {
			if (E(e)) {
				let r = el(e, n.value);
				return r.exists ? {
					value: r.value,
					paths: U(t, r.index)
				} : void 0;
			}
			if (D(e)) {
				let r = String(n.value);
				return C(e, r) ? {
					value: e[r],
					paths: this.formatStringLiteralPath(t, r)
				} : void 0;
			}
		}, this.handleSlices = ({ value: e, paths: t }, n) => {
			if (!E(e)) return [];
			let r = T(e), i = n.step ?? 1, a, o, s, c;
			if (i === 0) return [];
			i > 0 ? (a = n.start === null ? 0 : W(n.start, r), o = n.end === null ? r : W(n.end, r)) : (a = n.start === null ? r - 1 : W(n.start, r), o = n.end === null ? -r - 1 : W(n.end, r)), i > 0 ? (s = Math.max(a, 0), c = Math.min(o, r)) : (c = Math.min(a, r - 1), s = Math.max(o, -1));
			let l = [], u = i > 0 ? s : c;
			for (; i > 0 && u < c || i < 0 && u > s;) this.tick(), this.retain(), l.push({
				value: C(e, u) ? e[u] : void 0,
				paths: U(t, u)
			}), u += i;
			return l;
		}, this.handleUnions = (e, t) => {
			let n = [];
			for (let r of t.values) switch (this.tick(), r.type) {
				case "identifier":
					if (D(e.value)) {
						let t = this.handleIdentifier(e, r);
						A(t) && (this.retain(), n.push(t));
					}
					break;
				case "stringLiteral":
					if (D(e.value)) {
						let t = this.handleStringLiteral(e, r);
						A(t) && (this.retain(), n.push(t));
					}
					break;
				case "numericLiteral":
					if (E(e.value)) {
						let t = this.handleNumericLiteral(e, r);
						A(t) && (this.retain(), n.push(t));
					}
					break;
				case "wildcard":
					G(n, this.handleWildcard(e));
					break;
				case "slices":
				case "filterExpression": G(n, this.handleBracketExpressionContent(e, r));
			}
			return n;
		}, this.handleDotdot = (e, t) => {
			let n = [];
			return this.collectDotdot(e, t, n), n;
		}, this.collectDotdot = (e, t, n) => {
			let r = t.value, i = [];
			this.tick();
			let a = e;
			for (; a !== void 0;) {
				let e = a.value;
				switch (r.type) {
					case "bracketMember": {
						let e = this.handleBracketMemberContent(a, r.value);
						A(e) && (this.retain(), n.push(e));
						break;
					}
					case "bracketExpression":
						G(n, this.handleBracketExpressionContent(a, r.value));
						break;
					case "wildcard":
						G(n, this.handleWildcard(a));
						break;
					case "identifier": {
						let e = this.handleIdentifier(a, r);
						A(e) && (this.retain(), n.push(e));
					}
				}
				if (D(e)) {
					let t = w(e);
					this.tick(t.length), i.push({
						parent: a,
						keys: t,
						length: t.length,
						i: 0
					});
				} else E(e) && i.push({
					parent: a,
					keys: null,
					length: T(e),
					i: 0
				});
				for (a = void 0; i.length > 0;) {
					let e = i[i.length - 1];
					if (e.i >= e.length) {
						i.pop();
						continue;
					}
					let t = e.i++;
					if (e.keys === null) {
						this.tick();
						let n = e.parent.value;
						if (!C(n, t)) continue;
						a = {
							value: n[t],
							paths: U(e.parent.paths, t)
						};
					} else {
						let n = e.parent.value, r = e.keys[t];
						if (!C(n, r)) continue;
						a = {
							value: n[r],
							paths: this.formatStringLiteralPath(e.parent.paths, r)
						};
					}
					break;
				}
			}
		}, this.handleOperationContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "root": return this.handleRootQuery(t, t.next);
				case "current": return this.handleSubscript(e, t.next);
				case "value": return {
					value: t.value,
					paths: e.paths
				};
				case "groupOperation": return this.memoInvariant(t, () => this.handleOperationContent(e, t.value));
				case "functionCall": return {
					value: this.handleFunctionCall(e, t),
					paths: e.paths
				};
				case "operation": {
					let n = [], r = t;
					for (; r.type === "operation";) n.push({
						operator: r.operator,
						right: r.right
					}), r = r.left;
					let i = this.handleOperationContent(e, r)?.value;
					this.tick(n.length);
					for (let t = n.length - 1; t >= 0; t--) {
						let r = this.handleOperationContent(e, n[t].right)?.value;
						if (!O(i) || !O(r)) i = void 0;
						else switch (n[t].operator) {
							case "plus":
								i += r;
								break;
							case "minus":
								i -= r;
								break;
							case "div":
								i = r === 0 ? void 0 : i / r;
								break;
							case "multi": i *= r;
						}
					}
					return O(i) ? {
						value: i,
						paths: e.paths
					} : void 0;
				}
			}
		}, this.handleComparator = (e, t) => this.memoInvariant(t, () => this.evaluateComparator(e, t)), this.evaluateComparator = (e, t) => {
			let n = this.handleOperationContent(e, t.left)?.value;
			if (t.operator === "empty") return !E(n) && !k(n) ? !1 : (E(n) ? T(n) : n.length) === 0;
			if (t.operator === "reg") return uc(n, t.right.value, t.right.opts, this.tick, t);
			let r = this.handleOperationContent(e, t.right)?.value, i = lc[t.operator];
			if (i) {
				let e = this.isInvariant(t.right) ? this.siteSetCache(t.right) : void 0;
				return i(n, r, this.tick, e);
			}
			return !1;
		}, this.handleLogicalExpression = (e, t) => this.memoInvariant(t, () => this.evaluateLogicalExpression(e, t)), this.evaluateLogicalExpression = (e, t) => {
			let n = [], r = !this.isInvariant(t), i = t;
			for (; i.type === "logicalExpression" && (i === t || !r || !this.isInvariant(i));) n.push({
				operator: i.operator,
				right: i.right
			}), i = i.left;
			this.tick(n.length);
			let a = this.handleFilterExpressionContent(e, i);
			for (let t = n.length - 1; t >= 0; t--) (n[t].operator === "and" ? a : !a) && (a = this.handleFilterExpressionContent(e, n[t].right));
			return a;
		}, this.handleFunctionCall = (e, t) => this.memoInvariant(t, () => this.evaluateFunctionCall(e, t)), this.evaluateFunctionCall = (e, t) => {
			let n = t.name === "count" || t.name === "value", r = t.args.map((t) => {
				let r = this.handleOperationContent(e, t);
				return !n || t.type !== "root" && t.type !== "current" ? r?.value : r?.isIndefinite ? new rs(r.value) : new rs(A(r?.value) ? [r?.value] : []);
			}), i = I[t.name], a = t.args[1], o = a?.type === "stringLiteral" || a?.subtype === "string";
			return i ? i(r, this.tick, o ? t : void 0) : void 0;
		}, this.handleFilterExpressionContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "logicalExpression": return this.handleLogicalExpression(e, t);
				case "comparator": return this.handleComparator(e, t);
				case "groupExpression": return this.memoInvariant(t, () => this.handleFilterExpressionContent(e, t.value));
				case "notExpression": return this.memoInvariant(t, () => !this.handleFilterExpressionContent(e, t.value));
				case "functionCall": return !!this.handleFunctionCall(e, t);
				case "root": {
					let e = this.handleRootQuery(t, t.next);
					return e?.isIndefinite ? Array.isArray(e.value) && e.value.length > 0 : A(e);
				}
				case "current": {
					let n = this.handleSubscript(e, t.next);
					return n?.isIndefinite ? Array.isArray(n.value) && n.value.length > 0 : A(n);
				}
				case "value": return !!t.value;
			}
		}, this.handleBracketMemberContent = (e, t) => {
			switch (t.type) {
				case "identifier": return this.handleIdentifier(e, t);
				case "numericLiteral": return this.handleNumericLiteral(e, t);
				case "stringLiteral": return this.handleStringLiteral(e, t);
			}
		}, this.handleBracketExpressionContent = (e, t) => {
			let n = e.value;
			switch (t.type) {
				case "filterExpression": {
					let r = [];
					if (E(n)) this.forEachElement(n, (n, i) => {
						let a = {
							value: n,
							paths: U(e.paths, i)
						};
						this.handleFilterExpressionContent(a, t.value) && (this.retain(), r.push(a));
					});
					else if (D(n)) {
						let i = w(n);
						this.tick(i.length);
						for (let a of i) {
							if (!C(n, a)) continue;
							let i = {
								value: n[a],
								paths: this.formatStringLiteralPath(e.paths, a)
							};
							this.handleFilterExpressionContent(i, t.value) && (this.retain(), r.push(i));
						}
					}
					return r;
				}
				case "unions": return this.handleUnions(e, t);
				case "wildcard": return this.handleWildcard(e);
				case "slices": return this.handleSlices(e, t);
			}
		}, this.isIndefiniteSegment = (e) => {
			let t = e.value;
			return t.type === "bracketExpression" || t.type === "dotdot" || t.type === "dot" && t.value.type === "wildcard";
		}, this.selectMany = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketExpression": return this.handleBracketExpressionContent(e, n.value);
				case "dotdot": return this.handleDotdot(e, n);
				default: return this.handleWildcard(e);
			}
		}, this.selectOne = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketMember": return this.handleBracketMemberContent(e, n.value);
				case "dot":
					if (n.value.type === "identifier") return this.handleIdentifier(e, n.value);
					if (n.value.type === "numericLiteral") return this.handleDotNumericLiteral(e, n.value);
			}
		}, this.handleSubscript = (e, t) => {
			if (t === null) return e;
			let n = [], r = [{
				node: e,
				segment: t
			}], i = !1;
			for (; r.length > 0;) {
				let { node: e, segment: t } = r.pop(), a;
				if (this.isIndefiniteSegment(t)) i = !0, a = this.selectMany(e, t);
				else {
					this.tick();
					let n = this.selectOne(e, t);
					if (!A(n)) continue;
					a = [n];
				}
				let o = t.next;
				if (o === null) G(n, a);
				else for (let e = a.length - 1; e >= 0; e--) r.push({
					node: a[e],
					segment: o
				});
			}
			if (!i) return n[0];
			let a = [], o = [];
			for (let e of n) a.push(e.value), o.push(e.paths);
			return {
				value: a,
				paths: o,
				isIndefinite: !0
			};
		}, this.handleRoot = (e) => {
			try {
				return this.handleSubscript(this.rootPayload, e.next);
			} catch (e) {
				throw nr(e) ? new x("Query is nested too deeply") : rr(e) ? new x("Query result is too large") : e;
			}
		}, this.rootPayload = {
			value: e,
			paths: "$"
		}, this.adaptiveLimit = t.maxSteps === void 0, this.stepLimit = t.maxSteps ?? tl, this.retainedLimit = this.adaptiveLimit ? rl : 1e400;
	}
}, K = (e, t, n) => {
	let r = function(e) {
		let t;
		try {
			t = sr(e);
		} catch (e) {
			if (nr(e)) throw new cn(1, 1, "Expression is nested too deeply");
			if (e instanceof RangeError) throw new cn(1, 1, "Expression is too large to parse");
			if (e && typeof e == "object" && "location" in e && "message" in e) {
				let t = e;
				throw new cn(t.location.start.line, t.location.start.column, t.message);
			}
			throw e;
		}
		return function(e) {
			let t = [{
				node: e,
				context: "nodes"
			}], n = (e) => {
				for (let n = e.next; n; n = n.next) {
					let e = n.value;
					if (e.type === "dotdot" && (e = e.value), e.type !== "bracketExpression") continue;
					let r = e.value, i = r.type === "unions" ? r.values : [r];
					for (let e of i) e.type === "filterExpression" && t.push({
						node: e.value,
						context: "test"
					});
				}
			};
			for (; t.length > 0;) {
				let { node: e, context: r } = t.pop();
				if (typeof e != "object" || !e) continue;
				let i = e;
				if (ur(i)) r === "value" && !dr(i) && j("A non-singular query cannot be compared or used as a value: use a name or an index in each segment"), n(i);
				else switch (r === "nodes" && j(`Expected a query, found ${String(i.type)}`), i.type) {
					case "logicalExpression":
					case "notExpression":
					case "groupExpression":
						i.type === "logicalExpression" ? t.push({
							node: i.left,
							context: "test"
						}, {
							node: i.right,
							context: "test"
						}) : t.push({
							node: i.value,
							context: "test"
						});
						break;
					case "comparator": {
						let e = cr.has(i.operator) ? "value" : "any";
						t.push({
							node: i.left,
							context: e
						}), i.operator !== "reg" && t.push({
							node: i.right,
							context: e
						});
						break;
					}
					case "functionCall": {
						let e = i.name, n = lr[e], a = i.args;
						a.length !== n.args.length && j(`${e}() takes ${n.args.length} argument${n.args.length > 1 ? "s" : ""}, found ${a.length}`), r === "test" && !n.logical && j(`The result of ${e}() must be compared`), r === "value" && n.logical && j(`The result of ${e}() cannot be compared`), a.forEach((e, r) => t.push({
							node: e,
							context: n.args[r]
						}));
						break;
					}
					case "operation":
						t.push({
							node: i.left,
							context: "value"
						}, {
							node: i.right,
							context: "value"
						});
						break;
					case "groupOperation":
						t.push({
							node: i.value,
							context: r === "any" ? "any" : "value"
						});
						break;
					case "value": r === "test" && j("A literal must be compared");
				}
			}
		}(t), t;
	}(t), i = new cl(e, n).handleRoot(r);
	return !i?.isIndefinite && n.returnArray ? i === void 0 ? [] : [i.value] : i?.value;
}, ll = (e, t, n) => {
	let r = [];
	for (let i of t) {
		let t = K(e, i, n);
		A(t) && r.push(t);
	}
	return r;
}, q = (e, t, n = {}) => {
	try {
		return E(t) ? ll(e, t, n) : K(e, t, n);
	} catch (e) {
		if (!n.hideExceptions) throw e;
		return n.returnArray ? [] : void 0;
	}
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/applyStaticInstruction.js
ul = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, dl = (e, t, n = !1) => {
	let r = b[e.templateKey];
	if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let i = q(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	return (0, ul[e.destinationPath?.action])?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
}, eu = (e, t) => {
	if (!((e) => typeof e == "object" && !!e && !Array.isArray(e))(e)) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = J(t, i);
	return n;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/forChildren/index.js
tu = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => J(t, e));
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/commonReplace.js
nu = (e, t, n) => {
	n && console.log("inStringTemplate, inElement : ", e, t);
	let r = typeof t == "object" && !!t && "rowData" in t;
	if (e === "${agg:count}" && r) return Array.isArray(t.rowData) ? t.rowData.length : void 0;
	if (e === "${rowValue}") {
		if (r) return t.rowData;
		if (typeof t == "string") return t;
	}
	return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/guard/index.js
ru = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t, typeof e), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (e === null || typeof e != "object" && typeof e != "string" || Array.isArray(e)) throw TypeError("inElement must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/meta.js
iu = {
	name: "json-transformer-funcs-primitive",
	version: "1.11.1"
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/index.js
au = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: iu,
		applyTemplate: e
	});
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/index.js
J = (e, t, n) => {
	n && console.log("localElement, localTemplate : ", e, t), ru(e, t, n);
	let r = structuredClone(t);
	return typeof r == "string" ? nu(r, e) : (typeof r != "object" || !r || ("textContent" in r && (r.textContent = ((e, t, n) => nu(e, t, n))(r?.textContent, e, n)), "attributes" in r && (r.attributes = eu(r?.attributes, e)), "children" in r && (r.children = tu(r?.children, e))), r);
};
au(J);
// node_modules/json-transformer-funcs-one-dimension/src/v11/guard/index.js
var ou = (e, t, n) => {
	if (n && (console.log("inSource : ", e), console.log("inTemplate : ", t)), !Array.isArray(e)) throw TypeError("inSource must be an Array");
	if (e.length === 0) throw Error("inSource cannot be empty");
	if (!t || typeof t != "object" && typeof t != "string" && Array.isArray(inElement)) throw TypeError("inTemplate must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/meta.js
su = {
	name: "json-transformer-funcs-one-dimension",
	version: "1.10.1"
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/index.js
cu = (e, t) => {
	if (typeof globalThis < "u") return globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.oneDimension = {
		meta: su,
		individualTemplate: e,
		template: t
	}, globalThis.ks.transformer.funcs.oneDimension;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/index.js
Y = (e, t, n) => {
	let r = t;
	return ou(e, r, n), e.map((e) => J(e, r, n));
}, X = (e, t) => (ou(e, t), e.map((e) => J(e, e[t])));
cu(X, Y);
// node_modules/json-transformer-funcs-two-dimensions/src/v10/index.js
var lu = ({ outer: e = [], outerSpec: t, getInner: n, innerSpec: r } = {}) => e.map((e) => {
	let i = J(e, t), a = n ? n(e) : [];
	return i.children = a.length > 0 ? Y(a, r) : [], i;
}), uu = ({ columns: e = [], data: t = [], columnSpec: n, rowSpec: r } = {}) => lu({
	outer: Array.isArray(t) ? t : t?.data ?? t?.rows ?? [],
	outerSpec: r,
	innerSpec: n,
	getInner: (t) => e.map((e) => ({
		...e,
		rowValue: t[e.columnName]
	}))
}), du = ({ columns: e = [], data: t = [], rows: n, columnSpec: r, rowSpec: i } = {}) => {
	let a = n ?? (Array.isArray(t) ? t : t?.data ?? t?.rows ?? []);
	return lu({
		outer: e,
		outerSpec: r,
		innerSpec: i,
		getInner: (e) => Array.isArray(e.options) && e.options.length > 0 ? e.options.map((e) => typeof e == "object" ? e : { rowValue: e }) : a.map((t) => ({
			...t,
			rowValue: t[e.columnName] ?? t.value ?? t
		}))
	});
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/buildResult.js
ed = {
	applyTemplate: (e, t) => J(t, b[e.templateKey]),
	fromCollection: (e, t) => Y(t, b[e.templateKey]),
	rowOnColumn: (e, t) => uu({
		columns: t.columns,
		data: t.rows,
		columnSpec: b[e.templateKey?.columnKey],
		rowSpec: b[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => du({
		columns: t.columns,
		data: t.rows,
		columnSpec: b[e.templateKey?.columnKey],
		rowSpec: b[e.templateKey?.rowKey]
	})
}, td = (e, t) => {
	let n = ed[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/readSource.js
nd = {
	applyTemplate: (e, t) => q(t, e.sourcePath),
	fromCollection: (e, t) => q(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: q(t, e.sourcePath?.columns),
		rows: q(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: q(t, e.sourcePath?.columns),
		rows: q(t, e.sourcePath?.rows)
	})
}, rd = (e, t) => {
	let n = nd[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/writeResult.js
id = (e, t, n) => {
	let r = q(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0] ?? (Array.isArray(t.base) ? t.base : null);
	r && (e.func === "applyTemplate" ? r.push(n) : r.push(...n));
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/registerGlobal/meta.js
ad = {
	name: "json-renderers-run-instructions-steps-single",
	version: "1.5.1"
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/registerGlobal/index.js
od = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps.single = {
		meta: ad,
		runInstructions: e
	});
}, 
// node_modules/json-renderers-run-instructions-steps-single/src/v5/index.js
sd = (e, t, n = !1) => {
	if (n && console.log("start : ", e, t), e.skipIf && q(t.base, e.skipIf, { returnArray: !0 }).length > 0) return t;
	if (e.func === null) return dl(e, t, n);
	let r = rd(e, t);
	n && console.log("source : ", r);
	let i = td(e, r);
	return n && console.log("result : ", i), id(e, t, i), n && console.log("state : ", t), t;
};
od(sd);
// node_modules/json-renderers-run-instructions-steps/src/v20/single/index.js
var Z = (e, t, n = !1) => {
	let r = et[e];
	if (!r) throw Error(`Single instruction not found: ${e}`);
	return sd(dt(e, r), t, n);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/error.js
Q = (e, t, n = {}) => {
	throw n.type === "multi" ? Error(`Invalid multi instruction "${e}" at step ${n.stepIndex + 1}: ${t}`) : Error(`Invalid single instruction "${e}": ${t}`);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/func.js
$ = /* @__PURE__ */ new Set([
	null,
	"applyTemplate",
	"fromCollection",
	"rowOnColumn",
	"columnOnRow"
]), cd = (e, t, n) => {
	let r = (t) => Q(e, t, n);
	(!t || typeof t != "object" || Array.isArray(t)) && r("expected an instruction object"), $.has(t.func) || r(`unsupported or missing func "${t.func}"`);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/destinationPath.js
ld = /* @__PURE__ */ new Set([
	"unshift",
	"push",
	"unshiftSerialToRows",
	"pushToRows"
]), ud = (e, t, n) => {
	let r = (t) => Q(e, t, n), i = t.destinationPath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("destinationPath must be an object"), (typeof i.jsonPath != "string" || i.jsonPath.trim().length === 0) && r("destinationPath.jsonPath must be a non-empty string"), t.func === null && !ld.has(i.action) && r(`unsupported or missing destinationPath.action "${i.action}"`);
}, dd = (e, t, n) => {
	let r = (t) => Q(e, t, n), i = (e, t) => {
		typeof e == "string" && e.trim().length > 0 || r(`${t} must be a non-empty string`), b[e] === void 0 && r(`template was not found for ${t} "${e}"`);
	};
	if (t.func === "rowOnColumn" || t.func === "columnOnRow") {
		let e = t.templateKey;
		(!e || typeof e != "object" || Array.isArray(e)) && r("templateKey must contain rowKey and columnKey"), i(e.rowKey, "templateKey.rowKey"), i(e.columnKey, "templateKey.columnKey");
	} else i(t.templateKey, "templateKey");
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/sourcePath.js
ef = (e) => typeof e == "string" && e.trim().length > 0, tf = (e, t, n) => {
	let r = (t) => Q(e, t, n);
	if (t.func === null) return;
	if (t.func === "applyTemplate" || t.func === "fromCollection") {
		ef(t.sourcePath) || r("sourcePath must be a non-empty string");
		return;
	}
	let i = t.sourcePath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("sourcePath must contain rows and columns paths"), ef(i.rows) && ef(i.columns) || r("sourcePath.rows and sourcePath.columns must be non-empty strings");
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/index.js
nf = (e, t, n = { type: "single" }) => (cd(e, t, n), ud(e, t, n), dd(e, t, n), tf(e, t, n), t), 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guardMultiSteps.js
rf = (e, t) => {
	if (!Array.isArray(t)) throw Error(`Multi instruction not found: ${e}`);
	return t.forEach((t, n) => {
		nf(e, t, {
			type: "multi",
			stepIndex: n
		});
	}), t;
}, 
// node_modules/declarative-instructions-multi/src/v4/index.js
af = {
	"options-serial": [
		{
			narration: "Prepend the serial column width to the table colgroup.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForSerial",
			func: null
		},
		{
			narration: "Prepend the serial header cell to the table header row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		},
		{
			narration: "Prepend the serial number cell into each table body row.",
			destinationPath: {
				action: "unshiftSerialToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "buildBodyCell",
			func: null
		},
		{
			narration: "Prepend the serial footer cell to the table footer row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		}
	],
	"options-options-showButton": [
		{
			narration: "Append the options column width to the table colgroup.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForOption",
			func: null
		},
		{
			narration: "Append the options header cell to the table header row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForOption",
			func: null
		},
		{
			narration: "Append the options button cell into each table body row.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsButtonCell",
			func: null
		},
		{
			narration: "Append the options footer cell to the table footer row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "tdWithButtonSaveWarning",
			func: null
		}
	],
	"options-options-showEditButton": [
		{
			narration: "Append edit column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForEditOption",
			func: null
		},
		{
			narration: "Append edit header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForEditOption",
			func: null
		},
		{
			narration: "Append edit button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsEditButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the edit action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"options-options-showDeleteButton": [
		{
			narration: "Append delete column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForDeleteOption",
			func: null
		},
		{
			narration: "Append delete header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForDeleteOption",
			func: null
		},
		{
			narration: "Append delete button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsDeleteButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the delete action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"card-with-footer": [
		{
			narration: "Build card header content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardHeaderTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card body content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardBodyTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card footer content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardFooterTemplate",
			func: "applyTemplate"
		}
	],
	"table-search-toolbar": [
		{
			narration: "Insert the search toolbar frame before the table.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base.children"
			},
			sourcePath: null,
			templateKey: "searchToolbar",
			func: null,
			skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
		},
		{
			narration: "Insert the search label into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchLabel",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'table-title']"
		},
		{
			narration: "Insert the search helper text into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchHelper",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'search-feedback']"
		},
		{
			narration: "Insert the search input into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchInput",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'tableSearch']"
		}
	]
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/applyStaticInstruction.js
of = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, sf = (e, t, n = !1) => {
	let r = b[e.templateKey];
	if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let i = q(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	return (0, of[e.destinationPath?.action])?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/buildResult.js
cf = {
	applyTemplate: (e, t) => J(t, b[e.templateKey]),
	fromCollection: (e, t) => Y(t, b[e.templateKey]),
	rowOnColumn: (e, t) => uu({
		columns: t.columns,
		data: t.rows,
		columnSpec: b[e.templateKey?.columnKey],
		rowSpec: b[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => du({
		columns: t.columns,
		data: t.rows,
		columnSpec: b[e.templateKey?.columnKey],
		rowSpec: b[e.templateKey?.rowKey]
	}),
	loopWithIndividualTemplate: (e, t) => X(t, b[e.templateKey])
}, lf = (e, t) => {
	let n = cf[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/readSource.js
uf = {
	applyTemplate: (e, t) => q(t, e.sourcePath),
	fromCollection: (e, t) => q(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: q(t, e.sourcePath?.columns),
		rows: q(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: q(t, e.sourcePath?.columns),
		rows: q(t, e.sourcePath?.rows)
	})
}, df = (e, t) => {
	let n = uf[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/writeResult.js
ep = (e, t, n) => {
	let r = q(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	e.func === "applyTemplate" ? r[0]?.push(n) : r[0]?.push(...n);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/index.js
tp = (e, t, n = !1) => e.skipIf && q(t.base, e.skipIf, { returnArray: !0 }).length > 0 ? t : e.func === null ? sf(e, t, n) : (ep(e, t, lf(e, df(e, t))), n && console.log("state : ", t), t), 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStepsInOrder.js
np = (e, t, n = !1) => {
	for (let r of e) tp(r, t, n);
	return t;
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/executeStep.js
rp = {
	single: Z,
	multi: (e, t, n = !1) => np(rf(e, ((e) => af[e])(e)), t, n)
}, ip = (e, t, n = !1) => {
	if (!e || typeof e != "object") throw Error(`Invalid instruction descriptor: expected { type, key }, got ${String(e)}`);
	let { type: r, key: i } = e, a = rp[r];
	if (!a) throw Error(`Unsupported instruction type "${r}" for key "${i}". Expected "single" or "multi".`);
	return a(i, t, n);
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/registerGlobal/meta.js
ap = {
	name: "json-renderers-run-instructions-steps",
	version: "1.20.1"
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/registerGlobal/index.js
op = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps = {
		meta: ap,
		runInstructions: e
	});
}, 
// node_modules/json-renderers-run-instructions-steps/src/v20/index.js
sp = ({ instructions: e = [], base: t, data: n, showLog: r = !1 } = {}) => (e.forEach((e) => {
	ip(e, {
		base: t,
		data: n
	}, r);
}), t);
op(sp);
// node_modules/json-renderers-run-instructions/src/v25/runOptions/index.js
var cp = (e) => typeof e == "object" && !!e && !Array.isArray(e), lp = Array.from(/* @__PURE__ */ new Set([...Object.keys(et), ...Object.keys(af)])), up = (e) => et[e] === void 0 ? af[e] === void 0 ? null : {
	type: "multi",
	key: e
} : {
	type: "single",
	key: e
}, dp = ({ node: e, prefix: t, sequence: n, seen: r }) => {
	let i = (e) => {
		if (!e) return;
		let t = `${e.type}:${e.key}`;
		r.has(t) || (r.add(t), n.push(e));
	};
	for (let [a, o] of Object.entries(e)) {
		if (o === !1 || o == null) continue;
		let e = `${t}-${a}`;
		if (i(up(e)), cp(o)) dp({
			node: o,
			prefix: e,
			sequence: n,
			seen: r
		});
		else if (o === !0) {
			let t = `${e}-`;
			for (let e of lp) e.startsWith(t) && i(up(e));
		}
	}
}, em = ({ options: e = {} } = {}) => {
	if (!cp(e)) return [];
	let t = [];
	return dp({
		node: e,
		prefix: "options",
		sequence: t,
		seen: /* @__PURE__ */ new Set()
	}), t;
}, 
// node_modules/json-renderers-run-instructions/src/v25/registerGlobal/meta.js
tm = {
	name: "json-renderers-run-instructions",
	version: "1.25.1"
}, 
// node_modules/json-renderers-run-instructions/src/v25/registerGlobal/index.js
nm = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.render = {
		meta: tm,
		renderFunc: e
	});
}, 
// node_modules/json-renderers-run-instructions/src/v25/index.js
rm = (e) => {
	if (!e.baseFromSpec) return [];
	let t = de[e.baseFromSpec];
	if (t === void 0) throw Error(`Base spec not found: ${e.baseFromSpec}`);
	return structuredClone(t);
}, im = ({ instructionMainKey: e, instructionSubKey: t, data: n, options: r, showLog: i = !1 } = {}) => {
	let a = se[e]?.[t];
	if (!a) throw Error(`Definition not found: ${e}.${t}`);
	i && console.log("[v25] json-renderers-run-instructions : ", e, t);
	let o = rm(a), s = a["instructions-type"] ?? [], c = r ? em({ options: r }) : [], l = [...s, ...c];
	return i && console.log("[v25] instructions : ", l), sp({
		instructions: l,
		base: o,
		data: n,
		showLog: i
	});
};
nm(im);
// src/v63/index.js
var am = ({ type: e, data: t, columns: n, options: r, targetHtmlId: i, classToApply: a = "", appendPosition: o = "replace", showLog: s }) => re({
	jsonSpec: im({
		instructionMainKey: "table",
		instructionSubKey: e,
		data: {
			columns: n,
			data: t
		},
		options: r
	}),
	targetHtmlId: i,
	appendPosition: o,
	classToApply: a,
	showLog: s
});
r(am);
export { am as default, am as render };
