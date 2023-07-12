require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({18:[function(require,module,exports){
"use strict";

function area() {
	var input, filter, table, tr, td, cell, i, j;
	input = document.getElementById("multi-table-search-input");
	filter = input.value.toUpperCase();
	tables = document.getElementsByTagName("table");
	for (var t = 0; t < tables.length; t++) {
		tr = tables[t].getElementsByTagName("tr");
		for (i = 1; i < tr.length; i++) {
			// Hide the row initially.tr[i].style.display = "none";
			hiderow = true;
			td = tr[i].getElementsByTagName("td");
			for (var j = 0; j < td.length; j++) {
				cell = tr[i].getElementsByTagName("td")[j];
				if (cell) {
					if (cell.innerHTML.toUpperCase().indexOf(filter) > -1) {
						hiderow = false;
						tr[i].style.display = "table-row";
						break;
					}
				}
			}
			if (hiderow) {
				tr[i].style.display = "none";
			}
		}
	}
}

},{}]},{},[18]);
