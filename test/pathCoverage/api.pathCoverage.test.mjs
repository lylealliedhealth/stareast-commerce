import { spawn } from "node:child_process";
import request from "supertest";
import { expect } from "chai";

const BASE_URL = process.env.API_BASE_URL || "http://127.0.0.1:3000";
const SHOULD_MANAGE_SERVER = !process.env.API_BASE_URL;

let serverProcess;
let token;

async function waitForServerReady(timeoutMs = 15000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await request(BASE_URL).get("/healthcheck");
      if (response.status === 200) {
        return;
      }
    } catch (error) {
      // Server may still be booting; retry until timeout.
    }

    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  throw new Error(`API did not become ready within ${timeoutMs}ms at ${BASE_URL}`);
}

describe("Path coverage for Stareast Commerce API", function () {
  this.timeout(20000);

  before(async function () {
    if (SHOULD_MANAGE_SERVER) {
      serverProcess = spawn("npm", ["start"], {
        env: {
          ...process.env,
          PORT: "3000"
        },
        stdio: "ignore"
      });
    }

    await waitForServerReady();
  });

  after(function () {
    if (serverProcess) {
      serverProcess.kill("SIGTERM");
    }
  });

  it("covers GET /healthcheck", async function () {
    const response = await request(BASE_URL).get("/healthcheck");

    expect(response.status).to.equal(200);
    expect(response.body).to.deep.equal({ status: "ok" });
  });

  it("covers POST /register with duplicate README user", async function () {
    const response = await request(BASE_URL)
      .post("/register")
      .send({
        name: "Alice",
        email: "alice@example.com",
        password: "alice123"
      });

    expect(response.status).to.equal(409);
    expect(response.body).to.deep.equal({
      message: "email already registered"
    });
  });

  it("covers POST /login using existing README user", async function () {
    const response = await request(BASE_URL)
      .post("/login")
      .send({
        email: "alice@example.com",
        password: "alice123"
      });

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("token").that.is.a("string");

    token = response.body.token;
  });

  it("covers POST /checkout with JWT auth over HTTP", async function () {
    const response = await request(BASE_URL)
      .post("/checkout")
      .set("Authorization", `Bearer ${token}`)
      .send({
        paymentMethod: "cash",
        items: [
          { productId: 1, quantity: 2 },
          { productId: 3, quantity: 1 }
        ]
      });

    expect(response.status).to.equal(200);
    expect(response.body).to.include({
      paymentMethod: "cash",
      subtotal: 180,
      discount: 18,
      total: 162
    });
    expect(response.body.user).to.include({
      email: "alice@example.com"
    });
    expect(response.body.items).to.have.lengthOf(2);
  });
});
