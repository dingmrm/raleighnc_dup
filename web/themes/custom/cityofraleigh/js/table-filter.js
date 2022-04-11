function area() {
  var input, filter, table, tr, td, cell, i, j;
  input = document.getElementById("multi-table-search-input");
  filter = input.value.toUpperCase();
  tables = document.getElementsByTagName("table");
  for (var t = 0; t < tables.length; t++) {
    tr = tables[t].getElementsByTagName("tr");
    for (i = 1; i < tr.length; i++) { // Hide the row initially.tr[i].style.display = "none";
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
