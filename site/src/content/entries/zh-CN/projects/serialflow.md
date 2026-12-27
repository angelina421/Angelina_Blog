---
locale: zh-CN
kind: project
title: SerialFlow
description: 用 SerialFlow 调试串口、TCP 和 UDP，在同一个窗口里收发数据、解析帧、绘制实时波形。
translationKey: serialflow
cover: ../../../../assets/serialflow/workflow.png
---

<section>

## 先用模拟信号绘图

不用接开发板。打开「工作流」，把「串口接收」换成「数据生成」，将 `Temp` 输出连到「参数提取」，保留通往「绘图」的连线。

![数据生成、参数提取和绘图三个节点，下方示波器显示温度曲线](../../../../assets/serialflow/workflow.png)

点击「运行工作流」，打开底部的「绘图 1」。默认信号在 20 和 30 之间往复变化。用 A/B 游标对准相邻两个波峰，时间差应为 1 秒。

</section>

<section>

## 换成设备发来的数据

先在终端核对收发内容。图中用一对虚拟串口模拟设备应答，VCOM1 发出 `READ TEMP`，VCOM2 回复温度。橙色是发出的命令，青色是收到的数据。

![串口终端中交替显示的温度查询命令与应答](../../../../assets/serialflow/terminal.png)

接上真实设备后，选好 COM 口，按设备要求设置波特率和帧格式。如果设备也逐行发送 `Temp=25.6`，就把信号源换回「串口接收」，选中已连接的端口。后面的提取和绘图节点可以原样保留。

</section>

<section>

## 两路温度，三条曲线

假设一帧里有两个读数 `Hot=30.5,Cold=21.5`。分别提取为 `hot` 和 `cold`，把它们接到运算节点，计算 `delta = hot - cold`。这一帧的温差是 9。把三个值一起画出来，就能看出温差变大时，究竟是哪一路在变化。

如果两个探头各用一个串口，就按帧号或时间戳配对后再相减，避免把不同时刻的读数当成一组。

</section>
