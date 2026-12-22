import { assertEquals } from "../../deps.ts";
import { COLORS } from "../theme.ts";
import { TotalStarTrophy } from "../trophy.ts";

const has = (svg: string, text: string) => svg.includes(text);

Deno.test("A trophy has no CRT layer by default", () => {
  const svg = new TotalStarTrophy(58).render(COLORS.default);
  assertEquals(has(svg, "crt-"), false);
});

Deno.test("A CRT trophy glows and gets scanlines over its own panel", () => {
  const svg = new TotalStarTrophy(58).render(
    COLORS.default,
    0,
    0,
    110,
    false,
    true,
    true,
  );
  assertEquals(has(svg, 'filter="url(#crt-glow)"'), true);
  assertEquals(
    has(svg, 'width="109" height="109" fill="url(#crt-scanlines)"'),
    true,
  );
  assertEquals(
    has(svg, 'width="109" height="109" fill="url(#crt-vignette)"'),
    true,
  );
  // Static: nothing in it moves.
  assertEquals(has(svg, "<animate"), false);
});

Deno.test("A CRT trophy without background only glows", () => {
  const svg = new TotalStarTrophy(58).render(
    COLORS.default,
    0,
    0,
    110,
    true,
    true,
    true,
  );
  assertEquals(has(svg, 'filter="url(#crt-glow)"'), true);
  assertEquals(has(svg, "crt-scanlines"), false);
});
