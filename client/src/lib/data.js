import paceLogo from "@/assets/pace_autonomous_logo.jpg";
import srichaitanyaLogo from "@/assets/srichaitanya_college_logo.jpg";
import sreeBharathiLogo from "@/assets/sree_bharathi_high_school_logo.jpg";
import acmLogo from "@/assets/acm_student_chapter_logo.jpg";
import bitsilicaLogo from "@/assets/bitsilica_logo.png";

export const getAssetPath = (path) => {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${cleanPath}`;
};

export const personalInfo = {
  name: "Hemanth Madu",
  roleLine: "Embedded Systems Engineer",
  focusAreas: "Embedded Linux · Linux Device Drivers · FreeRTOS · Bare-Metal Firmware",
  intro:
    "I write bare-metal and FreeRTOS firmware for STM32, LPC2148, and ESP32 boards, and build character device drivers on Linux Kernel 6.x. Most of my time goes into getting hardware, interrupts, and software to talk cleanly.",
  aboutParagraphs: [
    "I work close to the hardware — configuring peripheral registers directly, coordinating tasks in FreeRTOS, and stepping across the boundary between user space and Linux kernel space.",
    "At Bitsilica Pvt Ltd, I developed low-level peripheral drivers and application firmware in Embedded C for STM32 and LPC2148 platforms across UART, SPI, I2C, ADC, and GPIO, using interrupts and DMA to keep CPU load down.",
    "On the Embedded Linux side, I have compiled a custom Linux 6.8.0 kernel with menuconfig, built a software RTC character device driver as a loadable kernel module, exposed device nodes through /dev and sysfs, and traced driver behavior with dmesg and printk.",
  ],
  quickFacts: [
    { label: "Location", value: "Hyderabad, Telangana" },
    { label: "Platforms", value: "STM32L476RG, STM32F411RE, LPC2148, ESP32" },
    { label: "Protocols", value: "UART, SPI, I2C, GPIO" },
    { label: "OS & RTOS", value: "Ubuntu (Kernel 6.x), FreeRTOS" },
    { label: "Languages", value: "C (Embedded C), Python, ARM Assembly (basics)" },
    { label: "Degree", value: "B.Tech CSE, May 2025 (8.63 / 10)" },
  ],
  email: "hemanthmadu6454@gmail.com",
  phone: "+91 9491142102",
  location: "Hyderabad, Telangana",
  github: "https://github.com/hemu-madu",
  linkedin: "https://www.linkedin.com/in/hemanth-madu",
  resumeUrl: "Hemanth_Madu_Resume.pdf",
};

export const skillCategories = [
  {
    id: "platforms",
    label: "Embedded platforms",
    skills: [
      { name: "STM32 (STM32L476RG, STM32F411RE)" },
      { name: "LPC2148 (ARM7TDMI)" },
      { name: "ESP32" },
      { name: "Arduino", icon: "devicon-arduino-plain" },
    ],
  },
  {
    id: "embedded-linux",
    label: "Embedded Linux",
    skills: [
      { name: "Linux Kernel Development", icon: "devicon-linux-plain" },
      { name: "Kernel Module Programming" },
      { name: "Character Device Drivers" },
      { name: "Embedded Linux" },
      { name: "Buildroot (Basics)" },
      { name: "Yocto (Basics)" },
    ],
  },
  {
    id: "linux-driver-dev",
    label: "Linux driver development",
    skills: [
      { name: "GPIO Driver" },
      { name: "UART Driver" },
      { name: "SPI Driver" },
      { name: "I2C Driver" },
      { name: "Character Device Drivers" },
      { name: "Kernel Modules" },
      { name: "Kernel Space vs User Space" },
      { name: "Device Tree" },
      { name: "Makefiles" },
    ],
  },
  {
    id: "linux-kernel-skills",
    label: "Linux kernel skills",
    skills: [
      { name: "Kernel Compilation" },
      { name: "Kernel Configuration" },
      { name: "Cross-Compilation" },
      { name: "Bootloader Basics (U-Boot)" },
      { name: "dmesg & printk Debugging" },
    ],
  },
  {
    id: "firmware-rtos",
    label: "Firmware & RTOS",
    skills: [
      { name: "Bare-Metal Firmware" },
      { name: "FreeRTOS" },
      { name: "Task Scheduling" },
      { name: "Queues & Mutexes" },
      { name: "Semaphores" },
      { name: "Context Switching" },
      { name: "Interrupt-Driven Programming" },
      { name: "DMA-Based Communication" },
      { name: "Memory Management" },
    ],
  },
  {
    id: "protocols",
    label: "Communication protocols",
    skills: [
      { name: "UART / USART" },
      { name: "SPI" },
      { name: "I2C" },
      { name: "GPIO Interfacing" },
    ],
  },
  {
    id: "languages",
    label: "Programming languages",
    skills: [
      { name: "C (Embedded C)", icon: "devicon-c-plain" },
      { name: "Python", icon: "devicon-python-plain" },
      { name: "ARM Assembly (Basics)" },
    ],
  },
  {
    id: "dev-tools",
    label: "Development tools",
    skills: [
      { name: "STM32CubeIDE" },
      { name: "Keil uVision" },
      { name: "GCC Toolchain", icon: "devicon-gcc-plain" },
      { name: "Cross-Compiler (arm-linux-gnueabihf)" },
      { name: "Git & GitHub", icon: "devicon-git-plain" },
      { name: "VS Code", icon: "devicon-vscode-plain" },
    ],
  },
  {
    id: "debugging-validation",
    label: "Debugging & validation",
    skills: [
      { name: "dmesg" },
      { name: "printk" },
      { name: "RealTerm" },
      { name: "GDB" },
      { name: "Breakpoints" },
      { name: "Register-Level Inspection" },
      { name: "Watch Windows" },
    ],
  },
  {
    id: "operating-systems",
    label: "Operating systems",
    skills: [
      { name: "Linux (Ubuntu, Kernel 6.x)", icon: "devicon-linux-plain" },
      { name: "Windows", icon: "devicon-windows8-original" },
    ],
  },
];

export const experience = [
  {
    id: "bitsilica",
    role: "Embedded Systems Engineer",
    company: "Bitsilica Pvt Ltd",
    employmentType: "Full-time",
    period: "June 2025 – October 2026",
    location: "Hyderabad, Telangana",
    logo: bitsilicaLogo,
    logoAlt: "Bitsilica Pvt Ltd",
    summary:
      "Built low-level peripheral drivers and application firmware in Embedded C for STM32 and LPC2148 platforms, pairing DMA and interrupt-driven I/O with FreeRTOS multitasking and hardware validation.",
    responsibilities: [
      "Developed low-level peripheral drivers and application-level firmware for STM32 and LPC2148 platforms using Embedded C.",
      "Configured and validated microcontroller peripherals including UART, SPI, I2C, ADC, and GPIO via register-level programming and HAL.",
      "Implemented DMA-based and interrupt-driven communication mechanisms, reducing CPU overhead and improving data throughput.",
      "Designed and integrated FreeRTOS-based multitasking applications with task scheduling, queue management, and synchronization primitives (mutexes, semaphores).",
      "Performed hardware-software integration, system clock configuration, and peripheral timing verification for reliable embedded operation.",
      "Diagnosed and resolved communication failures using serial terminals (RealTerm), peripheral register inspection, and structured debug workflows.",
      "Contributed to end-to-end embedded solution development spanning hardware interfacing, firmware implementation, and system-level validation.",
    ],
    tech: [
      "Embedded C",
      "STM32",
      "LPC2148",
      "FreeRTOS",
      "UART",
      "SPI",
      "I2C",
      "ADC",
      "GPIO",
      "DMA",
      "Interrupts",
      "RealTerm",
      "HAL",
    ],
  },
];

export const projects = [
  {
    id: "linux-device-driver",
    index: "01",
    title: "Linux Device Driver Development and Custom Kernel Compilation",
    platform: "Ubuntu · Kernel 6.8.0",
    category: "Linux kernel",
    summary:
      "Compiled a custom Linux 6.8.0 kernel for an ARM-based platform and wrote a software Real-Time Clock (RTC) character device driver as a loadable kernel module with full /dev and sysfs integration.",
    architecture: {
      title: "Kernel space to user space path",
      layers: [
        "User space: C test app calling open(), read(), write(), and ioctl() on /dev/rtc_dev0",
        "VFS layer: Routes system calls to the driver's file_operations callbacks",
        "Character driver: cdev registration, dynamic device numbers, copy_to_user and copy_from_user",
        "sysfs & /dev: class_create() and device_create() using the Linux 6.4+ API signature",
        "Tracing: Module load/unload lifecycle checked through dmesg and printk logs",
      ],
    },
    highlights: [
      "Compiled and configured a custom Linux kernel (6.8.0) for an ARM-based embedded platform, including menuconfig-based kernel configuration and Makefile-driven build.",
      "Developed a software Real-Time Clock (RTC) character device driver as a Linux kernel module, implementing open, read, write, and ioctl operations in kernel space.",
      "Registered the character device driver with the kernel using dynamic device number allocation and sysfs class integration, enabling user-space access via /dev.",
      "Implemented and loaded/unloaded kernel modules dynamically; validated driver behavior using dmesg log inspection and printk-based kernel tracing.",
      "Resolved gcc-12 compatibility issues, kernel header flag conflicts, and API changes introduced in Linux kernel 6.4+ (class_create() signature update).",
      "Built practical familiarity with kernel space vs user space boundaries, character device registration, and Linux driver lifecycle management.",
    ],
    tags: [
      "Linux Kernel 6.8.0",
      "Character Driver",
      "LKM",
      "sysfs & /dev",
      "ioctl",
      "dmesg & printk",
      "Makefiles",
    ],
    githubUrl: "https://github.com/hemu-madu",
  },
  {
    id: "rtos-surveillance-system",
    index: "02",
    title: "Smart RTOS-Based Multi-Sensor Surveillance System",
    platform: "STM32L476RG · FreeRTOS",
    category: "RTOS firmware",
    summary:
      "Real-time security node running FreeRTOS on STM32L476RG, combining motion, radar, environmental, and light sensors with W25Q SPI flash logging and ESP32 Wi-Fi/Bluetooth alert forwarding.",
    architecture: {
      title: "FreeRTOS task and interrupt flow",
      layers: [
        "Sensors & peripherals: IR motion, microwave radar, BME280 (I2C), OPT3001 (I2C), W25Q flash (SPI), ESP32 (UART)",
        "Interrupts: Priority-based EXTI handlers with debouncing for fast motion response",
        "Tasks: Sensor acquisition, motion alert handling, flash logging, and wireless alert tasks",
        "IPC & locking: Queues, counting semaphores, and mutexes coordinating shared I2C/SPI buses",
        "Wireless bridge: ESP32 UART link with filtering to strip boot-log noise",
      ],
    },
    highlights: [
      "Architected and implemented a real-time office security system integrating IR motion, microwave radar, BME280 environmental, and OPT3001 ambient light sensors on STM32L476RG.",
      "Designed FreeRTOS task hierarchy with inter-task communication via queues, counting semaphores, and mutexes to ensure deterministic multi-sensor data acquisition and alert generation.",
      "Developed interrupt-driven motion detection handlers achieving low-latency event response with debounce and priority-based ISR design.",
      "Implemented SPI-based W25Q Flash logging driver and I2C drivers for BME280 and OPT3001 from register-level specifications; validated using serial terminal debugging.",
      "Integrated ESP32 as a UART-bridged WiFi/Bluetooth co-processor for wireless alert transmission; implemented UART filtering to suppress ESP32 boot-log noise.",
      "Performed end-to-end system validation including FreeRTOS heap and stack profiling, float-safe printf configuration (nano.specs), and peripheral timing verification.",
    ],
    tags: [
      "STM32L476RG",
      "FreeRTOS",
      "Queues & Mutexes",
      "BME280 (I2C)",
      "OPT3001 (I2C)",
      "W25Q Flash (SPI)",
      "ESP32 (UART)",
    ],
    githubUrl: "https://github.com/hemu-madu",
  },
  {
    id: "stm32-sdcard-logger",
    index: "03",
    title: "STM32-Based Low-Level Driver Development and SD Card Temperature Logger",
    platform: "STM32 · Bare-Metal",
    category: "Bare-metal",
    summary:
      "Register-level GPIO, SPI, and UART drivers written from scratch in Embedded C without HAL, paired with a custom SPI-mode SD card logger storing timestamped temperature records in CSV format.",
    architecture: {
      title: "Layered bare-metal driver structure",
      layers: [
        "Register layer: Direct struct-pointer access to RCC, GPIOx, SPIx, and USARTx registers",
        "Peripheral drivers: Push-pull/alternate-function GPIO, SPI master, and UART Tx/Rx drivers",
        "Storage protocol: Custom SPI-mode SD card initialization and block read/write routines",
        "Application layer: CSV temperature logging with interrupt-driven button retrieval",
        "Debugging: Continuous serial logging checked over RealTerm",
      ],
    },
    highlights: [
      "Designed and implemented bare-metal peripheral drivers for GPIO, SPI, and UART from scratch in Embedded C without HAL abstraction, targeting full register-level control.",
      "Developed a custom SPI-mode SD card interface to log real-time temperature sensor data in structured CSV format, enabling persistent data storage and retrieval.",
      "Implemented interrupt-driven user button handling to trigger on-demand data retrieval and serial terminal log display via UART.",
      "Built a modular, layered driver architecture separating hardware abstraction, protocol layer, and application logic for scalability and reusability.",
      "Validated system reliability through continuous real-time data logging sessions and structured serial debugging using RealTerm.",
    ],
    tags: [
      "STM32",
      "Bare-Metal",
      "Embedded C",
      "GPIO / SPI / UART",
      "SD Card (SPI)",
      "CSV Logging",
      "RealTerm",
    ],
    githubUrl: "https://github.com/hemu-madu",
  },
];

export const architectureModels = [
  {
    id: "linux-kernel",
    label: "Linux char driver",
    title: "Linux character device driver stack",
    subtitle: "Ubuntu · Kernel 6.8.0",
    description:
      "How a user-space C test program crosses the syscall boundary, moves through VFS dispatch, and talks to a custom RTC character device module.",
    nodes: [
      {
        layer: "User space",
        context: "Application",
        items: [
          { name: "C test application", desc: "Calls open(), read(), write(), and ioctl() on /dev/rtc_dev0" },
          { name: "glibc wrapper", desc: "Maps library calls into system call traps" },
        ],
      },
      {
        layer: "Kernel subsystem",
        context: "Syscall / VFS",
        items: [
          { name: "System call handler", desc: "Validates pointers and switches into kernel context" },
          { name: "Virtual File System", desc: "Resolves inode and invokes file_operations callbacks" },
        ],
      },
      {
        layer: "Character driver module",
        context: "LKM",
        items: [
          { name: "cdev & file_operations", desc: "Implements .open, .read, .write, and .unlocked_ioctl" },
          { name: "Safe user copies", desc: "copy_to_user() and copy_from_user() with mutex protection" },
          { name: "sysfs & /dev", desc: "class_create() and device_create() register the device node" },
        ],
      },
      {
        layer: "Hardware & tracing",
        context: "Runtime",
        items: [
          { name: "Register / RTC logic", desc: "Manages simulated RTC state across driver calls" },
          { name: "dmesg & printk", desc: "Captures module init, ioctl, and exit logs" },
        ],
      },
    ],
  },
  {
    id: "freertos-stack",
    label: "FreeRTOS tasks",
    title: "FreeRTOS multi-task surveillance flow",
    subtitle: "STM32L476RG · FreeRTOS",
    description:
      "How EXTI motion interrupts wake high-priority FreeRTOS tasks while mutexes and queues coordinate shared I2C, SPI, and UART hardware.",
    nodes: [
      {
        layer: "Hardware interrupts",
        context: "ISR context",
        items: [
          { name: "IR / radar EXTI", desc: "Triggers on motion edge with debounced priority ISR" },
          { name: "xSemaphoreGiveFromISR", desc: "Signals the waiting alert task immediately" },
        ],
      },
      {
        layer: "Sensor & alert tasks",
        context: "High priority",
        items: [
          { name: "Motion alert task", desc: "Unblocks on semaphore to handle detected events" },
          { name: "Sensor acquisition task", desc: "Reads BME280 and OPT3001 data over I2C" },
        ],
      },
      {
        layer: "Synchronization",
        context: "Kernel IPC",
        items: [
          { name: "Bus mutexes", desc: "Prevents concurrent collisions on shared I2C and SPI buses" },
          { name: "Message queues", desc: "Passes structured sensor packets between tasks" },
        ],
      },
      {
        layer: "Storage & alerts",
        context: "I/O tasks",
        items: [
          { name: "W25Q flash logger", desc: "Writes event and sensor records over SPI" },
          { name: "ESP32 UART bridge", desc: "Filters boot noise and forwards wireless alerts" },
        ],
      },
    ],
  },
  {
    id: "baremetal-bus",
    label: "STM32 bare-metal",
    title: "STM32 register-level driver layout",
    subtitle: "ARM Cortex-M · No HAL",
    description:
      "Direct register access from the Cortex-M core through the AHB and APB buses down to GPIO pins, SPI-mode SD storage, and UART logs.",
    nodes: [
      {
        layer: "ARM Cortex-M core",
        context: "Processor",
        items: [
          { name: "CPU & NVIC", desc: "Dispatches prioritized button and peripheral interrupts" },
          { name: "SysTick / timing", desc: "Drives timing and periodic sampling intervals" },
        ],
      },
      {
        layer: "Bus matrix",
        context: "AHB / APB",
        items: [
          { name: "AHB bus", desc: "Connects the core to GPIO ports A, B, and C" },
          { name: "APB1 / APB2 buses", desc: "Feeds SPI and USART peripherals through prescalers" },
        ],
      },
      {
        layer: "Direct registers",
        context: "Struct pointers",
        items: [
          { name: "RCC clock gating", desc: "Enables peripheral clocks before register configuration" },
          { name: "GPIO configuration", desc: "Sets MODER, OTYPER, OSPEEDR, and PUPDR bits" },
          { name: "SPI & UART control", desc: "Configures CR1, BRR, and status flags directly" },
        ],
      },
      {
        layer: "External devices",
        context: "Hardware",
        items: [
          { name: "SD card (SPI mode)", desc: "Persists temperature records in CSV format" },
          { name: "RealTerm over UART", desc: "Streams stored logs on demand when button is pressed" },
        ],
      },
    ],
  },
];

export const education = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech) — Computer Science and Engineering",
    institution: "PACE Institute of Technology and Sciences",
    location: "Ongole, Andhra Pradesh",
    period: "2021 – 2025",
    score: "CGPA 8.63 / 10",
    logo: paceLogo,
    logoAlt: "PACE Institute of Technology and Sciences",
    highlights: [
      "Graduated May 2025 with a CGPA of 8.63 / 10.",
      "Core coursework in Operating Systems, Computer Architecture, Data Structures, Algorithms, Computer Networks, and DBMS.",
      "Elected Chair of the ACM Student Chapter, organizing workshops on C programming, data structures, core CS concepts, and technical competitions.",
    ],
  },
  {
    id: "intermediate",
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College",
    location: "Eluru, Andhra Pradesh",
    period: "2019 – 2021",
    score: "78.9%",
    logo: srichaitanyaLogo,
    logoAlt: "Sri Chaitanya Junior College",
    highlights: [
      "Studied Mathematics, Physics (Mechanics, Electromagnetism, Semiconductor Electronics), and Chemistry.",
      "Scored 78.9% (789 / 1000) under the Andhra Pradesh State Board.",
    ],
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (SSC)",
    institution: "Sri Bharathi High School",
    location: "Eluru, Andhra Pradesh",
    period: "2018 – 2019",
    score: "GPA 9.2 / 10",
    logo: sreeBharathiLogo,
    logoAlt: "Sri Bharathi High School",
    highlights: [
      "Scored 92% (GPA 9.2 / 10) in Secondary School Board examinations.",
    ],
  },
];

export const certifications = [
  {
    id: "iot-nptel",
    title: "Introduction to Internet of Things",
    issuer: "NPTEL (IIT Program)",
    topic: "Embedded & RTOS",
  },
  {
    id: "pcap-python",
    title: "PCAP: Programming Essentials in Python",
    issuer: "Cisco",
    topic: "Python",
  },
];

export const leadership = [
  {
    id: "acm-chair",
    title: "Chair — ACM Student Chapter",
    organization: "Association for Computing Machinery (ACM)",
    institution: "PACE Institute of Technology and Sciences, Ongole",
    membershipId: "8730306",
    period: "2021 – 2025",
    logo: acmLogo,
    logoAlt: "ACM Student Chapter",
    summary:
      "Ran hands-on coding sessions and mentored junior students in C programming, data structures, and core computer science fundamentals.",
    responsibilities: [
      "Led coding workshops and knowledge-sharing sessions on C programming, data structures, and core computer science concepts for 50+ student members.",
      "Mentored junior students in problem-solving, programming fundamentals, and debugging through hands-on coding activities.",
      "Organized technical events, coding challenges, and peer-learning sessions while coordinating student teams.",
    ],
  },
];
