/* Setter lyst eller mørkt utseende før siden tegnes, så den ikke blinker hvitt.
   Først brukes valget eleven har gjort før. Finnes det ikke, følger vi innstillingen på maskinen.
   Går noe galt, for eksempel når lagring er slått av, brukes lyst. */
try { document.documentElement.dataset.modus = JSON.parse(localStorage.getItem("greve:modus")) || (matchMedia("(prefers-color-scheme: dark)").matches ? "mork" : "lys"); } catch { document.documentElement.dataset.modus = "lys"; }
