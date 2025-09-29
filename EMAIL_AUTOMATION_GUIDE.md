# Email Automation & Calendar Integration Guide

## Overview

This application now includes comprehensive email automation and calendar integration features that allow users to:

- Send emails directly from task detail pages and dashboard cards
- Use pre-built email templates with variable substitution
- Schedule meetings and calls with automatic calendar event creation
- Integrate with Microsoft Outlook via Graph API

## Features

### 1. Email Automation

#### Email Buttons
- **Task Detail Page**: Email buttons appear based on task type
  - Email tasks: "Send Email" button
  - Meeting/Call tasks: "Schedule Meeting/Call" + "Send Email" buttons
  - Other tasks: "Send Email" button

- **Dashboard Cards**: Small email/calendar icons on each task card
  - Email icon for email tasks and general communication
  - Calendar icon for meetings and calls

#### Email Templates
Six pre-built templates with variable substitution:

1. **Follow-up Email** - For general follow-ups
2. **Meeting Request** - For scheduling meetings
3. **Project Update** - For status updates
4. **Call Summary** - For call follow-ups
5. **Task Completion** - For completion notifications
6. **General Inquiry** - For general communication

#### Template Variables
Templates support automatic variable substitution:
- `{{taskName}}` - Name of the task
- `{{customerName}}` - Customer name
- `{{projectName}}` - Project name
- `{{taskDescription}}` - Task description
- `{{senderName}}` - Sender name (configurable)
- `{{companyName}}` - Company name (configurable)
- And many more...

### 2. Calendar Integration

#### Meeting Scheduling
- Create calendar events directly from tasks
- Automatic attendee invitation based on customer email
- Support for online meetings (Teams integration)
- Quick time suggestions based on task due dates

#### Supported Task Types
- **Meetings**: Full calendar integration with meeting details
- **Calls**: Calendar events with call information
- **Email tasks**: Optional calendar reminders
- **Other tasks**: General scheduling capabilities

### 3. Microsoft Outlook Integration

#### Authentication
The application integrates with Microsoft Graph API for:
- Sending emails through user's Outlook account
- Creating calendar events in user's calendar
- Accessing user profile information

#### Required Permissions
- `Mail.Send` - Send emails on behalf of user
- `Calendars.ReadWrite` - Create and manage calendar events
- `User.Read` - Access basic user profile

## Usage Guide

### Setting Up Email Templates

1. **Template Selection**: Choose from pre-built templates or start with no template
2. **Variable Customization**: Modify template variables to match your needs
3. **Content Editing**: Customize subject and body content
4. **Preview**: Use the preview function to review before sending

### Sending Emails

#### From Task Detail Page:
1. Open any task detail page
2. Look for email buttons in the actions section
3. Click "Send Email" or "Schedule Meeting/Call"
4. Fill in the email composer modal
5. Send or save as draft

#### From Dashboard:
1. Hover over any task card
2. Click the email (✉️) or calendar (📅) icon
3. Complete the email composer
4. Send the email

### Scheduling Meetings

1. Click "Schedule Meeting" or "Schedule Call" button
2. Fill in meeting details:
   - Start and end times
   - Location (or mark as online meeting)
   - Attendees (auto-populated from customer data)
3. Compose invitation email
4. Send email and create calendar event

### Template Customization

Templates can be customized by:
1. Selecting a template in the email composer
2. Modifying the template variables section
3. Editing the subject and body content
4. Saving as draft for future use

## Technical Implementation

### File Structure

```
src/
├── types/email.ts                           # Email and calendar type definitions
├── data/emailTemplates.json                # Pre-built email templates
├── services/
│   ├── emailService.ts                     # Microsoft Graph email integration
│   ├── calendarService.ts                  # Microsoft Graph calendar integration
│   └── emailTemplateService.ts             # Template management and processing
├── components/features/email/
│   └── EmailComposerModal.vue              # Main email composition interface
└── pages/
    ├── TaskDetailPage.vue                  # Enhanced with email buttons
    └── ActivityDashboard.vue               # Enhanced with email buttons
```

### Key Services

#### EmailService
- Handles Microsoft Graph API authentication
- Sends emails and creates drafts
- Validates email addresses
- Manages attachments

#### CalendarService
- Creates calendar events via Graph API
- Generates events from task data
- Provides meeting time suggestions
- Handles online meeting integration

#### EmailTemplateService
- Loads and manages email templates
- Performs variable substitution
- Generates template suggestions based on task type
- Provides template customization

### Integration Points

#### Task Detail Pages
Email buttons are conditionally rendered based on:
- Task type (email, meeting, call, etc.)
- Authentication status with Microsoft Graph
- User permissions

#### Dashboard Cards
Email icons appear on task cards with:
- Click handlers for email composition
- Task type-specific actions
- Hover states for better UX

## Configuration

### Environment Variables
```env
# Microsoft Graph API Configuration
VITE_GRAPH_CLIENT_ID=your_client_id
VITE_GRAPH_TENANT_ID=your_tenant_id
VITE_GRAPH_REDIRECT_URI=your_redirect_uri
```

### Template Customization
Edit `src/data/emailTemplates.json` to:
- Add new templates
- Modify existing templates
- Update template variables
- Change template categories

### User Configuration
Update template variables in `emailTemplateService.ts`:
- Default sender information
- Company details
- Signature templates

## Best Practices

### Email Templates
1. Keep templates concise and professional
2. Use meaningful variable names
3. Provide fallback values for missing variables
4. Test templates with different data scenarios

### Calendar Integration
1. Always provide meaningful meeting subjects
2. Include agenda or description in meeting body
3. Set appropriate meeting durations
4. Use online meetings for remote participants

### User Experience
1. Provide clear feedback on email send status
2. Show loading states during API calls
3. Handle authentication errors gracefully
4. Offer preview functionality before sending

## Troubleshooting

### Common Issues

#### Authentication Errors
- Ensure Microsoft Graph app is properly configured
- Check required API permissions are granted
- Verify redirect URI matches configuration

#### Email Send Failures
- Check user has valid Outlook account
- Verify email addresses are properly formatted
- Ensure user has send permissions

#### Calendar Event Failures
- Check calendar write permissions
- Verify attendee email addresses
- Ensure meeting times are valid

### Error Handling
The application includes comprehensive error handling for:
- Network connectivity issues
- API rate limiting
- Invalid data formats
- Authentication failures

## Future Enhancements

### Planned Features
1. **Email Tracking**: Read receipts and open tracking
2. **Advanced Templates**: Rich text and HTML templates
3. **Bulk Operations**: Send emails to multiple recipients
4. **Integration Expansion**: Support for other email providers
5. **Analytics**: Email and meeting statistics
6. **Automation Rules**: Trigger emails based on task events

### Customization Options
1. **Custom Template Editor**: Visual template builder
2. **Signature Management**: Multiple signature options
3. **Branding**: Company logo and color schemes
4. **Workflow Integration**: Connect with external systems

## Support

For technical support or feature requests:
1. Check the troubleshooting section above
2. Review Microsoft Graph API documentation
3. Contact the development team
4. Submit issues via the project repository

---

*This guide covers the email automation and calendar integration features. For general application usage, refer to the main README.md file.*
