```mermaid
graph TD
  subgraph Frontend_Components
    subgraph admin
      AdminAnalytics[AdminAnalytics]
      AdminCompaniesManagement[AdminCompaniesManagement]
      AdminProfileSettings[AdminProfileSettings]
      AdminStudentsProgress[AdminStudentsProgress]
      RoleManagement[RoleManagement]
      UserManagement[UserManagement]
    end
    subgraph auth
      LoginScreen[LoginScreen]
      SignupScreen[SignupScreen]
    end
    subgraph charts
      PlacementCharts[PlacementCharts]
    end
    subgraph figma
      ImageWithFallback[ImageWithFallback]
    end
    subgraph layout
      MainNavigation[MainNavigation]
      Navbar[Navbar]
      Sidebar[Sidebar]
    end
    subgraph modules
      Achievements[Achievements]
      AdminDashboard[AdminDashboard]
      AdvancedAnalytics[AdvancedAnalytics]
      AIMockInterview[AIMockInterview]
      AIResumeBuilder[AIResumeBuilder]
      AITools[AITools]
      AlumniDashboard[AlumniDashboard]
      AlumniIntelligence[AlumniIntelligence]
      ApplicationKanban[ApplicationKanban]
      CalendarView[CalendarView]
    end
    subgraph ui
      accordion[accordion]
      alertdialog[alert-dialog]
      alert[alert]
      aspectratio[aspect-ratio]
      avatar[avatar]
      badge[badge]
      breadcrumb[breadcrumb]
      Breadcrumbs[Breadcrumbs]
      button[button]
      calendar[calendar]
    end
  end

  subgraph Services
    AuthContextService[AuthContext]
    linkedinIntegrationService[linkedinIntegration]
  end

  subgraph Data
    MockDB[mockUsers]
  end

  Frontend_Components --> Services
  Services --> MockDB
```
