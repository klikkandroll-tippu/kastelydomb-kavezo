<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


## Kastélydomb — kötelező kiadási ellenőrzések

Érvényes minden emberi és asszisztens által végzett weboldal-, tartalom-, menü-, konfiguráció- és publikálási módosításra.

1. Módosítás előtt olvasd el ezt a fájlt. A Vercel éles domain aliasából azonosítsd a tényleges éles deployment ID-t és Git commitot; ellenőrizd az aktuális main HEAD-et és hasonlítsd össze őket. Ha a main elavult vagy eltérő, állj meg és egyeztesd a verziókat; ne indulj korábbi ágból.
2. Az ellenőrzött naprakész mainből hozz létre külön munkavégzési ágat. Csak a kért fájlokat módosítsd. Ne írj felül meglévő funkciót, adatot vagy jóváhagyott grafikát. Ne változtass adatbázison, ügyféladaton, rendelésen vagy fizetési beállításon külön engedély nélkül.
3. Kiadás előtt ellenőrizd a Git diffet a tényleges éles commithoz képest (fájlok, hozzáadások, törlések, konfiguráció, navigáció, átirányítások). Igazold, hogy a jelölt verzió tartalmazza az összes jóváhagyott éles változtatást. Váratlan eltérés, régi alap vagy nem ellenőrizhető állapot esetén TILOS az élesítés.
4. Futtass buildet és teszteld a kiadási jelöltet külön környezetben. Legalább /, /napimenu (aktuális hét, ételek, mennyiség, rendelési feltételek), /ajanlatok, /ajanlatok/karacsonyi-menu (amíg aktív), /etlap, /asztalfoglalas, /kapcsolat, /palyazatok (jelenleg négy projekt), /admin (bejelentkezési felület), /unnep (amíg aktív, tényleges megnyitás) ellenőrzendő. Ellenőrizd a módosított funkciót mobilon is. Éles tesztrendelést, foglalást vagy fizetést ne küldj külön jóváhagyás nélkül. Ne tekintsd a HTTP 200-at önmagában sikernek.
5. Rögzítsd a tesztelt commit SHA-t, a deployment ID-t és a visszaállítható utolsó működő deploymentet. Kizárólag a tesztelt commitot publikáld, megfelelő production környezetben; ne élesíts pusztán ág-név alapján. Élesítés közben az automatikus alias-hozzárendelés kockázatát ellenőrizd; amennyiben lehetséges, előkészített production buildet tesztelj a domain hozzárendelése előtt.
6. Élesítés után a domain aliasából igazold a helyes deploymentet és commitot; friss böngészőben, közvetlenül a domainen ismételd meg a fenti füstteszteket. Hiba esetén állítsd vissza az utolsó igazoltan működő deploymentet, ha ez a jóváhagyott helyreállítás körébe tartozik, és jelezd a hibát.
7. A main legyen a hiteles fejlesztési alap. Ne hagyj jóváhagyott éles változtatást kizárólag külön release ágon. Ne törölj vagy írj át ágakat, történetet vagy mentést jóváhagyás nélkül. Új módosításnál ellenőrizd ismét a main és az éles verzió viszonyát.
8. A munka lezárásakor közöld a tényleges ellenőrzések eredményét, az éles commitot, az eltéréseket, az el nem végzett teszteket és a fennmaradó kockázatot. Ne állítsd, hogy a teljes rendelési folyamat működik, ha csak az űrlapot láttad.

Napi ellenőrzés: olvasási jogosultsággal ellenőrizd a domain és a GitHub/Vercel verzió összhangját, a fenti kulcsoldalakat és az aktuális menü megjelenését. Eltérés vagy ellenőrizhetetlenség esetén adj konkrét riasztást; ne publikálj és ne módosíts adatot automatikusan. A napi ellenőrzés nem helyettesíti az élesítés előtti és utáni ellenőrzést.
