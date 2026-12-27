---
locale: en
kind: project
title: SerialFlow
description: Debug serial, TCP, and UDP connections with SerialFlow. Inspect messages, parse frames, and plot live signals in one window.
translationKey: serialflow
cover: ../../../../assets/serialflow/workflow-en.png
---

<section>

## Start with a simulated signal

Open **Flow** and replace **Serial RX** with **Signal generator**. Connect its `Temp` output to **Extract parameters** and keep the existing connection to **Plot**.

![Signal generator, parameter extraction, and plotting nodes above a live temperature trace](../../../../assets/serialflow/workflow-en.png)

Run the flow and open **Plot 1**. The default signal swings between 20 and 30. Place the A/B cursors on consecutive peaks to check the period. They should be one second apart.

</section>

<section>

## Switch to a device

Check the exchange in the terminal first. Here a pair of virtual ports stands in for the hardware. VCOM1 sends `READ TEMP` in orange and receives the response from VCOM2 in cyan.

![Temperature requests and replies in the serial terminal](../../../../assets/serialflow/terminal-en.png)

With a real sensor, select its COM port and match its baud rate and framing. If it sends lines like `Temp=25.6`, switch the source back to **Serial RX** and select the connected port. The extraction and plotting nodes can stay as they are.

</section>

<section>

## Two readings, three traces

For a frame like `Hot=30.5,Cold=21.5`, extract `hot` and `cold` and feed them into **Calculate**. The expression `delta = hot - cold` gives 9 for this frame. Plot all three values together to see which sensor is driving a widening gap.

If the probes use separate ports, pair samples by frame number or timestamp before subtracting them so the readings represent the same instant.

</section>
