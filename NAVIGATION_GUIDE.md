# Navigation Guide - 100+ Features

**Server**: http://localhost:5173/

---

## How to Access Each Dashboard

### Option 1: Via Browser Directly
Open browser and modify URL to navigate:

```
http://localhost:5173/?module=student-expanded
http://localhost:5173/?module=tpo-expanded
```

### Option 2: Via App Navigation
1. Login to app
2. Click on module selector in navigation
3. Choose desired dashboard

### Option 3: Via Sidebar/Menu
- Student role: See student dashboards
- TPO role: See TPO dashboards

---

## 📱 Student Dashboard Expanded

**Route**: `'student-expanded'`

### Tabs (Click to navigate)

| # | Tab Name | Icon | Features |
|---|----------|------|----------|
| 1 | 🔍 Discover Jobs | Search | Job discovery, grid/list view, search, filters, match scores |
| 2 | ✅ Applied Jobs | Check | View applications, status tracking, interview stages |
| 3 | 🔖 Bookmarks | Bookmark | Saved jobs, quick apply, sort options |
| 4 | 🎤 Interviews | Video | Mock interviews, tips, Q&A, communication skills |
| 5 | 📄 Resume | FileText | Upload, edit, AI generation, score checker |
| 6 | 👤 Profile | User | Profile overview, CGPA, completion tracking |
| 7 | ⚡ Skills | Zap | Technical skills, soft skills, endorsements |
| 8 | 💻 Projects | Code | Project portfolio, GitHub links, live demos |
| 9 | 🏆 Certifications | Award | Certifications, issuer info, verification |
| 10 | 👨‍🏫 Mentoring | Users | Alumni directory, mentoring requests |
| 11 | 📊 Analytics | BarChart | Profile views, applications, match scores |
| 12 | 🌐 Network | Globe | Network size, connections, expansion |

### Key Features to Try

1. **Discover Jobs Tab**
   - Click "Grid" or "List" to toggle view
   - Type in search box to filter
   - Click "View Details" to see job match breakdown
   - Click heart icon to bookmark

2. **Resume Tab**
   - Click "Edit Resume" to modify
   - Click "Generate with AI" for AI-powered resume
   - Click "View Resume Score" to check score

3. **Projects Tab**
   - View all projects with skills
   - Click GitHub link to see code
   - Click Live Demo link to visit site

4. **Mentoring Tab**
   - See alumni mentors
   - Click "Request Mentoring" to send request

---

## 🏢 TPO Dashboard Expanded

**Route**: `'tpo-expanded'`

### Tabs (Click to navigate)

| # | Tab Name | Icon | Features |
|---|----------|------|----------|
| 1 | 📊 Dashboard | Home | Overview, metrics, funnel, top companies |
| 2 | 🏢 Companies | Building2 | Company management, search, filters, contacts |
| 3 | 🎯 Leads | Target | 4-stage pipeline, lead cards, status tracking |
| 4 | 📧 Outreach | Mail | Email campaigns, templates, performance metrics |
| 5 | ✅ Approvals | Check | Pending approvals, review queue, approve/reject |
| 6 | 📈 Analytics | BarChart3 | Hiring timeline, departments, source of hire |
| 7 | ⚙️ Settings | Settings | Notifications, team members, preferences |

### Key Features to Try

1. **Dashboard Tab**
   - View 4 key metrics at top
   - See placement funnel breakdown
   - Check top 5 companies

2. **Companies Tab**
   - Search for companies
   - View company cards
   - Click "Contact" to reach out
   - Click "Details" for more info

3. **Leads Tab**
   - See leads organized by status
   - View company & HR contact info
   - Track last contact date
   - Click "Next Step" to move lead

4. **Outreach Tab**
   - Click "New Campaign" to create
   - View campaign performance metrics
   - See email open/click rates
   - Click "View Stats" for details

5. **Approvals Tab**
   - See pending approvals (8)
   - Review email draft
   - Click "Approve" to send
   - Click "Review" to edit

6. **Analytics Tab**
   - View 6-month hiring timeline
   - See department distribution
   - Check source of hire breakdown

---

## 🎛️ Dashboard Comparison

### Student Dashboard Expanded
- **Best for**: Exploring jobs, managing applications, career growth
- **Key action**: Apply to jobs
- **Main tabs**: 12
- **Focus**: Job discovery, resume, interviews, mentoring

### TPO Dashboard Expanded
- **Best for**: Managing leads, outreach, analytics
- **Key action**: Send outreach emails
- **Main tabs**: 7
- **Focus**: Company relationships, hiring pipeline, approvals

---

## 🔄 Workflow Examples

### Example 1: Student Finding Jobs
1. Go to StudentDashboardExpanded
2. Click "🔍 Discover Jobs" tab
3. Search for "React" or "Python"
4. View jobs in grid mode
5. Click on job to see details
6. Check match score (87%, 91%, etc.)
7. Click "Bookmark" to save
8. Click "Apply Now" button

### Example 2: TPO Managing Leads
1. Go to TPODashboardExpanded
2. Click "🎯 Leads" tab
3. See 4-stage pipeline
4. View leads by status (Proposed, Contacted, etc.)
5. Click "Next Step" on a lead
6. See approval pending (if outreach needed)
7. Go to "✅ Approvals" tab
8. Review and click "Approve" to send email

### Example 3: Viewing Analytics
1. Go to StudentDashboardExpanded
2. Click "📊 Analytics" tab
3. See 4 key metrics (views, applications, score, messages)
4. View trends and changes

OR

1. Go to TPODashboardExpanded
2. Click "📈 Analytics" tab
3. See hiring timeline (6 months)
4. View department distribution
5. Check source of hire breakdown

---

## 💡 Pro Tips

### Student Dashboard
- **Bookmark jobs**: Save favorites for later
- **Toggle view**: Use Grid/List based on preference
- **Search smart**: Search by job title, company, or skill
- **Complete profile**: Improves job matches
- **Request mentoring**: Connect with alumni

### TPO Dashboard
- **Dashboard first**: Get overview of metrics
- **Manage leads**: Track through 4-stage pipeline
- **Review approvals**: Always approve before sending emails
- **Check analytics**: Monitor hiring performance
- **Team management**: Add team members in Settings

---

## 🎨 UI Components You'll See

All dashboards feature:

- **Cards**: Colorful gradient cards with info
- **Badges**: Status indicators (Success, Warning, etc.)
- **Buttons**: Action buttons throughout
- **Tabs**: Single-row navigation (no dropdowns!)
- **Icons**: Visual indicators for each section
- **Animations**: Smooth transitions between tabs
- **Progress bars**: Visual representations of data
- **Modals**: Popup windows for details

---

## ⚡ Performance Tips

- **First load**: May take 1-2 seconds (HMR enabled)
- **Tab switching**: Instant due to memoization
- **Search**: Real-time filtering
- **Responsive**: Works on all screen sizes

---

## 🆘 Troubleshooting

### Can't see Student Expanded?
- Ensure logged in as student role
- Try refreshing browser
- Check if route is: `'student-expanded'`

### Can't see TPO Expanded?
- Ensure logged in as TPO role
- Check if route is: `'tpo-expanded'`
- Try clearing browser cache

### Tabs not appearing?
- Scroll horizontally on mobile
- Check browser zoom level (should be 100%)

### Animations not smooth?
- May be browser performance
- Try disabling extensions
- Update browser to latest version

---

## 📋 Feature Checklist

### Student Dashboard - Verify These Work
- [ ] Search box filters jobs
- [ ] Grid/List toggle works
- [ ] Bookmark button saves job
- [ ] Match score displays (color-coded)
- [ ] Tab navigation smooth
- [ ] All 12 tabs accessible
- [ ] Profile shows CGPA & status
- [ ] Resume upload available
- [ ] Mentoring shows alumni
- [ ] Analytics show metrics

### TPO Dashboard - Verify These Work
- [ ] Dashboard shows 4 metrics
- [ ] Placement funnel displays
- [ ] Lead pipeline shows stages
- [ ] Company search works
- [ ] Campaign metrics visible
- [ ] Approvals show pending items
- [ ] Analytics show charts
- [ ] All 7 tabs accessible
- [ ] Tab switching instant
- [ ] Settings available

---

## 🚀 Ready to Explore?

1. **Start here**: Go to http://localhost:5173/
2. **Pick role**: Student or TPO
3. **Pick dashboard**: Original or Expanded
4. **Explore**: Click through all tabs
5. **Test**: Try searching, filtering, navigating
6. **Enjoy**: See 100+ features in action! 🎉

---

**Total Features**: 100+
**Total Dashboards**: 11 (9 original + 2 expanded)
**All Tabs**: 19 (12 student + 7 TPO)
**Status**: ✅ Live and ready

Happy exploring! 🚀
