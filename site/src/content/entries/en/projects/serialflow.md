---
locale: en
kind: project
title: SerialFlow
description: A modern Windows interface for serial and network debugging with visual workflows, built-in plugins and reusable presets.
translationKey: serialflow
cover: ../../../../assets/serialflow/workflow-en.png
---

<section>

## A modern debugging workspace

Keep serial, TCP and UDP connections open side by side. In the terminal, orange marks sent commands and cyan marks received data. Filter by direction or switch between text and HEX to inspect a frame.

![The SerialFlow terminal showing temperature requests and replies](../../../../assets/serialflow/terminal-en.png)

In this example, VCOM1 sends `READ TEMP` and VCOM2 replies. The built-in virtual ports let you try both sides without hardware.

</section>

<section>

## Build a visual workflow

Drag **Signal generator**, **Extract parameters** and **Plot** onto the canvas. Connect the ports from left to right and run the flow to see a temperature trace.

![A signal generator connected to parameter extraction and plotting](../../../../assets/serialflow/workflow-en.png)

When your device sends `Temp=25.6`, replace the generator with **Serial RX**. Keep the other nodes and branch the same value to **Calculate** and **Plot**.

</section>

<section>

## Extend your plugin library

Eight built-in plugins handle receiving, sending, parsing, calculation, plotting, signal generation, frame building and manual commands. Share a configured node as a JSON preset. Presets use built-in functions and run no external scripts.

Import the example below in **Flow**. Drag **mV → V** from the local library between an output named `ch1` and **Plot**. An input of 1500 mV becomes 1.5 V.

</section>
