---
locale: zh-CN
kind: project
title: SerialFlow
description: SerialFlow 是一款 Windows 串口与网络调试工具，提供现代化界面、可视化工作流和可复用的插件预设。
translationKey: serialflow
cover: ../../../../assets/serialflow/workflow.png
---

<section>

## 现代化界面，多路调试

串口、TCP 和 UDP 连接可以同时打开。在终端里，橙色表示发出的命令，青色表示收到的数据。按收发方向筛选记录，或切换文本与 HEX 视图，逐帧核对内容。

![SerialFlow 终端用橙色和青色区分温度查询与应答](../../../../assets/serialflow/terminal.png)

图中 VCOM1 发出 `READ TEMP`，VCOM2 回复温度。用内置的虚拟串口就能试一遍，无需连接硬件。

</section>

<section>

## 拖出一条可视化工作流

从插件库拖入「数据生成」「参数提取」和「绘图」，从左到右连接端口。运行工作流，温度曲线就会出现在下方的示波器里。

![工作流画布上连接的三个插件和下方实时波形](../../../../assets/serialflow/workflow.png)

设备接入后，如果它也发送 `Temp=25.6`，只需把信号源换成「串口接收」。同一个读数可以分两路，一路绘图，一路送去运算。

</section>

<section>

## 插件生态，从内置节点到本地预设

8 种内置插件覆盖串口收发、参数提取、数值运算、绘图、数据生成、组帧和命令发送。要复用常用的解析规则或换算公式，可以把节点配置写成 JSON 预设，分享给其他人。预设调用内置功能，不执行外部脚本。

试试下面的毫伏转伏预设。在「工作流」里点击「导入」，将「本地」库中的 **mV → V** 拖到名为 `ch1` 的输出与「绘图」之间。输入 1500 毫伏，图上就能读到 1.5 伏。

</section>
