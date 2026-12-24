/* Øvingsdatabasen til SQL-sidene: en oppdiktet spillbutikk.
   Alt mellom ` og ` er vanlig SQL, og linjer med -- er kommentarer.
   Databasen lages på nytt hver gang en elev trykker Kjør, så ingen kan ødelegge den for andre.
   Endrer du navn eller tall her, må du også se over øvelsene i mappa sql. */
window.OVINGSDATABASE = `
-- Firmaene som lager spillene
CREATE TABLE utvikler (id INTEGER PRIMARY KEY, navn TEXT, land TEXT);
INSERT INTO utvikler VALUES (1,'Nordlys Studio','Norge'),(2,'Pikselfabrikken','Norge'),(3,'Blå Elg','Sverige'),(4,'Kaffekopp Games','Danmark');
-- Spillene i butikken. utvikler_id peker til raden i tabellen utvikler
CREATE TABLE spill (id INTEGER PRIMARY KEY, tittel TEXT, sjanger TEXT, aar INTEGER, pris INTEGER, utvikler_id INTEGER REFERENCES utvikler(id));
INSERT INTO spill VALUES
(1,'Fjordracer','Racing',2021,249,1),(2,'Trollmarka','Eventyr',2023,399,1),(3,'Pikselbonden','Simulator',2020,149,2),
(4,'Elgjakten','Eventyr',2019,99,3),(5,'Nattskift','Skrekk',2024,299,2),(6,'Romkafeen','Simulator',2022,199,4),
(7,'Hyttekrim','Puslespill',2024,179,3),(8,'Bybanen','Simulator',2018,129,2);
-- Kundene. Sofie har ikke kjøpt noe, så LEFT JOIN får noe å vise
CREATE TABLE kunde (id INTEGER PRIMARY KEY, navn TEXT, by TEXT);
INSERT INTO kunde VALUES (1,'Amina','Tønsberg'),(2,'Jonas','Sandefjord'),(3,'Leah','Tønsberg'),(4,'Mikkel','Horten'),(5,'Sofie','Larvik');
-- Hvert salg kobler en kunde til et spill. Datoer skrives som år-måned-dag, så de kan sorteres
CREATE TABLE salg (id INTEGER PRIMARY KEY, kunde_id INTEGER REFERENCES kunde(id), spill_id INTEGER REFERENCES spill(id), dato TEXT);
INSERT INTO salg VALUES (1,1,2,'2026-01-12'),(2,1,5,'2026-01-12'),(3,2,1,'2026-01-20'),(4,3,2,'2026-02-03'),(5,3,3,'2026-02-03'),(6,3,8,'2026-02-14'),(7,4,5,'2026-03-01'),(8,2,2,'2026-03-09');
`;
