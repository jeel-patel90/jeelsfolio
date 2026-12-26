export const projects = [
  {
    slug: 'printer-agent',
    name: 'Printer Agent',
    wide: true,
    stack: ['Node.js', 'Express.js', 'TSPL', 'PowerShell', 'CUPS'],
    note: 'built at WZero Infotech',
    title: 'Printer Agent: Node.js TSPL label printing service',
    description: 'Printer Agent is a Node.js service that prints barcode and QR code labels from web apps to thermal printers using TSPL, without browser print dialogs.',
    points: [
      'A local service that lets web apps print barcode and QR labels to thermal printers without browser print dialogs.',
      'Generates TSPL for 100 × 25.4 mm labels, two per row, and sends raw jobs through the Windows spooler or CUPS.',
      'Runs as an auto-restarting Windows service with a bundled Node runtime, install scripts and rolling logs.',
    ],
    sections: [
      ['The problem it solves', 'Web applications can print labels to thermal printers directly, without browser print dialogs.'],
      ['How it works', 'A local agent exposes REST endpoints: /health, /list and /print. It generates TSPL commands for QR code labels (100 x 25.4 mm, two labels per row) and sends them as raw print jobs through the Windows print spooler (PowerShell and winspool) and through CUPS on Linux.'],
      ['Deployment', 'It is packaged as an auto-restarting Windows background service with a bundled Node runtime, install and uninstall scripts and rolling logs. It lists available printers and falls back to the system default printer.'],
      ['Background', 'Built at WZero Infotech.'],
    ],
  },
  {
    slug: 'cinematch',
    name: 'CineMatch',
    stack: ['React.js', 'Supabase', 'PostgreSQL', 'Prisma', 'Socket.IO'],
    title: 'CineMatch: social movie platform with React and Supabase',
    description: 'CineMatch is a full-stack social movie platform with watchlists, ratings, posts and real-time chat, built with React, Supabase, PostgreSQL, Prisma and Socket.IO.',
    points: [
      'Social movie platform with watchlists, ratings, posts, comments and real-time messaging.',
      'Uses the OMDb API and Cloudinary for movie data and media.',
    ],
    sections: [
      ['What you can do', 'Keep personalized watchlists, rate movies and TV shows, write social posts and comments, and message people in real time.'],
      ['How it is built', 'A full-stack application with authentication, React.js on the frontend, Supabase with PostgreSQL and Prisma for data, and Socket.IO for real-time messaging.'],
      ['Integrations', 'The OMDb API supplies movie data and Cloudinary handles media.'],
    ],
  },
  {
    slug: 'lanshare',
    name: 'LanShare',
    stack: ['C#', '.NET'],
    note: 'personal project',
    title: 'LanShare: Windows LAN file sharing app in C# .NET',
    description: 'LanShare is a Windows app written in C# and .NET that discovers devices on a local network and transfers files between PCs with approval at each step.',
    points: [
      'Windows app that finds devices on a LAN and transfers files between PCs.',
      'Both device pairing and incoming transfers need approval.',
    ],
    sections: [
      ['What it does', 'Transfers files between Windows PCs on the same local network.'],
      ['How a transfer works', 'The app discovers devices on the LAN, asks for device approval, asks the receiver to approve each incoming transfer, and lets you select the destination before the files are sent.'],
      ['Background', 'A personal project by Jeel Bhalu.'],
    ],
  },
];
