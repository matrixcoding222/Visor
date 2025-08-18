# 🛡️ Visor - App Portfolio HUD

Your pilot-style heads-up display for monitoring multiple apps in one view. Visor centralizes identity, links, metrics, finances, and actions for every project with a smart linking system.

## ✨ Features

- **Smart Linking System**: Reusable Base Stacks (Vercel, OpenAI, GitHub, Social) that auto-populate for every new app
- **Fast App Creation**: Add new app in 30 seconds with stack selection and configuration
- **Portfolio Dashboard**: Live rollups showing total profit, costs, top performer, and app counts
- **App Management**: View details, edit custom links, clone templates, download backups, delete apps
- **Data Persistence**: localStorage with export/import JSON for portability
- **Offline Fallback**: Works without internet using built-in fallback data

## 🚀 Quick Start

1. **Clone the repo**
   ```bash
   git clone https://github.com/matrixcoding222/Visor.git
   cd Visor
   ```

2. **Open locally** (for development)
   ```bash
   python -m http.server 8000
   # Then visit http://localhost:8000/index.html
   ```

3. **Deploy to GitHub Pages** (for production)
   - Go to your repo Settings → Pages
   - Source: Deploy from a branch
   - Branch: main, folder: / (root)
   - Your dashboard will be live at: `https://matrixcoding222.github.io/Visor/`

## 🎯 How to Use

### Adding a New App
1. Click "+ Add New App"
2. Enter name, URL, description
3. Select Base Stacks (Vercel, OpenAI, GitHub, etc.)
4. Fill stack configuration (GitHub org/repo, Vercel project name, social handles)
5. Create → App card appears with all links!

### Base Stacks Available
- **Vercel Hosting**: Dashboard, usage, domains, project analytics
- **OpenAI API**: Usage, billing, playground, API keys
- **Google Analytics**: Analytics, Search Console, AdSense
- **GitHub Repository**: Repo, issues, actions
- **Creator Social Pack**: Twitter, Instagram, TikTok, YouTube

### Managing Apps
- **View Details**: See app info, status, stacks
- **Edit Links**: Add/remove custom links
- **Clone Template**: Duplicate an app as a starting point
- **Download Backup**: Export single app JSON
- **Delete**: Remove app from portfolio

## 🔧 Customization

### Adding Custom Links
- Click "Edit Links" on any app card
- Add key, name, and URL for custom services
- Links appear as chips on the app card

### Stack Configuration
- **GitHub**: Set org and repo names
- **Vercel**: Set project name and custom domain
- **Social**: Set Twitter, Instagram handles

## 📊 Data Management

### Export/Import
- **Export JSON**: Download entire portfolio
- **Import JSON**: Restore portfolio from backup
- **Individual Backup**: Download single app JSON

### Persistence
- Data automatically saves to localStorage
- Survives browser restarts
- Export regularly for backup

## 🏗️ Architecture

- **Frontend**: Vanilla HTML/CSS/JS (no frameworks)
- **Storage**: localStorage + JSON export/import
- **Deployment**: GitHub Pages (free hosting)
- **Offline**: Built-in fallback data

## 🚧 Future Enhancements

- Live API integrations (Vercel, Google Analytics)
- Real-time financial tracking
- Advanced filtering and search
- Mobile responsiveness
- Team collaboration features

## 💡 Pro Tips

1. **Use Base Stacks**: Don't recreate common services - use the templates
2. **Regular Backups**: Export JSON monthly to avoid data loss
3. **Stack Configuration**: Fill in the variables for dynamic links
4. **Clone Templates**: Use existing apps as starting points for new ones

## 🆘 Troubleshooting

**Dashboard not loading?**
- Ensure you're serving from a web server (not file://)
- Check browser console for errors
- Try the offline fallback

**Modal stuck open?**
- Press Escape key
- Click backdrop or X button
- Hard refresh the page

**Data not persisting?**
- Check localStorage in DevTools
- Export JSON as backup
- Clear localStorage and re-import

## 📝 License

MIT License - use freely for personal and commercial projects.

---

**Built for developers who manage multiple apps. Ship fast, monitor smart.** 🚀
