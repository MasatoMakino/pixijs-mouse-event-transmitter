import { getMouseEvent } from "@masatomakino/fake-mouse-event";
import { describe, expect, test } from "vitest";
import { generateStage } from "./StageGenerator.js";

describe("MouseEventTransmitter before the first render", async () => {
  const { app, spyLog } = await generateStage();

  test("transmits an event on an interactive object, because PixiJS has no hit test target", () => {
    const option = {
      offsetX: app.canvas.width / 2,
      offsetY: app.canvas.height / 2,
    };
    app.canvas.dispatchEvent(getMouseEvent("wheel", option));

    expect(spyLog).toBeCalledWith(expect.objectContaining(option));
  });
});
