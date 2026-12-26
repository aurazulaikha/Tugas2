const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

const URL = "https://belajar-bareng.onrender.com/";

describe("Login Belajar Bareng", function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
  });

  beforeEach(async function () {
    await driver.get(URL);
    await driver.wait(until.elementLocated(By.id("username")), 10000);
  });

  afterEach(async function () {
    console.log(`[${this.currentTest.state}] ${this.currentTest.title}`);
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  async function submitLogin(username, password) {
    const userEl = await driver.findElement(By.id("username"));
    const passEl = await driver.findElement(By.id("password"));

    await userEl.clear();
    if (username) await userEl.sendKeys(username);

    await passEl.clear();
    if (password) await passEl.sendKeys(password);

    await driver.findElement(By.id("sign-in-submit")).click();
  }

  it("gagal login saat username dan password kosong", async function () {
    await submitLogin("", "");
    const url = await driver.getCurrentUrl();
    assert.ok(!url.includes("/users"));
  });

  it("gagal login saat password kosong", async function () {
    await submitLogin("belajarbareng", "");
    const url = await driver.getCurrentUrl();
    assert.ok(!url.includes("/users"));
  });

  it("gagal login saat username kosong", async function () {
    await submitLogin("", "belajarbareng");
    const url = await driver.getCurrentUrl();
    assert.ok(!url.includes("/users"));
  });

  it("gagal login dengan kredensial salah", async function () {
    await submitLogin("user_salah", "pass_salah");
    await driver.sleep(1000);
    const url = await driver.getCurrentUrl();
    assert.ok(!url.includes("/users"));
  });

  it("berhasil login dengan kredensial valid", async function () {
    await submitLogin("belajarbareng", "belajarbareng");
    await driver.wait(until.urlContains("/users"), 8000);

    const heading = await driver.wait(
      until.elementLocated(By.xpath("//*[contains(text(), 'List Users')]")),
      8000
    );
    assert.strictEqual(await heading.isDisplayed(), true);
  });
});
