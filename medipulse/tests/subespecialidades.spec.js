// Subespecialidades de Medicina Interna (data/especialidades.js) y el buscador del banco (js/banco.js).
const { test, expect } = require("@playwright/test");
const { vigilarErrores, sinDesborde, conTodoElBanco } = require("./ayudas");

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); await page.click("nav [data-go=banco]"); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test("todo caso incluido de Medicina Interna tiene subespecialidad", async ({ page }) => {
  const r = await page.evaluate(() => QUESTIONS.filter(q => q.specialty === "Medicina Interna" && subespDe(q) === "Otros").map(q => q.topic));
  expect(r).toEqual([]);
});

test("al elegir Medicina Interna salen sus subespecialidades y la práctica usa solo la elegida", async ({ page }) => {
  await expect(page.locator("#qSubs")).toHaveCount(0);
  await page.click('#qSpecs [data-sp="Medicina Interna"]');
  const total = await page.evaluate(() => QUESTIONS_BANCO.filter(q => subespDe(q) === "Cardiología").length);
  expect(total).toBeGreaterThan(40);
  await page.click('#qSubs [data-sub="Cardiología"]');
  await expect(page.locator("#qDisp")).toContainText(`${total} casos`);
  expect(await sinDesborde(page)).toBe(true);
  await page.click("#pr10");
  const fuera = await page.evaluate(() => sess.stages[0].items.map(i => subespDe(qById(i.id))).filter(s => s !== "Cardiología"));
  expect(fuera).toEqual([]);
});

test("al quitar Medicina Interna se olvida la subespecialidad", async ({ page }) => {
  await page.click('#qSpecs [data-sp="Medicina Interna"]');
  await page.click('#qSubs [data-sub="Nefrología"]');
  await page.click('#qSpecs [data-sp="Medicina Interna"]');
  expect(await page.evaluate(() => S.prac.subs)).toEqual([]);
});

test("el buscador está a la vista en cualquier modo y también limita la práctica al azar", async ({ page }) => {
  await conTodoElBanco(page);
  await page.fill("#qQuery", "rosacea");
  await expect.poll(() => page.evaluate(() => +document.querySelector("#qDisp").textContent.match(/\d+/)[0])).toBeLessThan(40);
  await page.click("#pr10");
  const r = await page.evaluate(() => sess.stages[0].items.every(i => qCoincide(qById(i.id), "rosacea")));
  expect(r).toBe(true);
});

test("la búsqueda entiende siglas, sinónimos y la subespecialidad, sin acertar dentro de otra palabra", async ({ page }) => {
  const r = await page.evaluate(() => {
    const c = (topic, vignette = "") => ({id: topic, specialty: "Medicina Interna", topic, vignette, options: []});
    return [
      qCoincide(c("Neumología · Embolia pulmonar"), "tep"),
      qCoincide(c("Cardiología · Infarto"), "iam"),
      qCoincide(c("Neurología · ACV isquémico"), "ictus"),
      qCoincide(c("Síncope · Caída"), "cardiologia"),
      qCoincide(c("Neurología · Otra cosa", "Fue un paso clave"), "tep"),
      qCoincide(c("Nefrología · Hiponatremia"), "natremia"),
    ];
  });
  expect(r).toEqual([true, true, true, true, false, true]);
});
