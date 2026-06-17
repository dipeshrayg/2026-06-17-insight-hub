# Insight Hub

## Overview
Insight Hub is a data analytics platform for environmental monitoring. It provides an interactive and user-friendly interface to explore, analyze, and visualize environmental data such as temperature, humidity, and air quality. The platform includes features like data visualizations, a filterable data table, and a persistent navigation system to switch between different views seamlessly.

### Features
- **Interactive Data Visualizations:** Easily switch between metrics to explore key trends.
- **Filterable Data Table:** View raw environmental data and filter it for better analysis.
- **Multi-View Architecture:** Navigate between Overview, Analytics, and Raw Data views using a persistent sidebar.
- **Responsive Design:** Seamlessly adapts to different screen sizes, providing a smooth user experience on desktop and mobile.

### Design Identity
- **Color Palette:** Green tones representing environmental themes.
- **Typography:** Modern, clean, and easy-to-read text.
- **Visual Feedback:** Dynamic updates in visualizations and data tables based on user interactions.

## Setup
No additional installations are required to run Insight Hub. 

### Steps:
1. Clone the repository:
```bash
git clone <repository-url>
```

2. Open the `index.html` file in your favorite web browser.

That's it! The application is ready to use.

### File Structure
```
├── index.html      # Main application file
├── app.js          # Application logic
├── README.md       # Project overview and guide
```

## How to Use

1. **Navigation:**
   - Use the sidebar on the left to navigate between views.
     - *Overview:* Brief information about Insight Hub.
     - *Analytics:* Interactive visualizations of environmental data.
     - *Raw Data:* A complete table of environmental data for in-depth analysis.

2. **Filter Dropdown (Analytics View):**
   - Use the filter dropdown to select the metric you want to visualize (e.g., Temperature, Humidity, Air Quality).
   - The chart will dynamically update to show the data for the selected metric.

3. **Data Table (Raw Data View):**
   - View a table displaying raw environmental data, including Date, Metric, and Value.
   - The data in the table is dynamically loaded and synchronized with the currently selected filters in the application.

## What It Demonstrates
Insight Hub showcases the following key aspects:

- **Interactive Data Visualization:** Using a filter dropdown, users can dynamically update displayed data in the visualization.
- **Dynamic Data Rendering:** The application dynamically updates content in the data table and charts based on user input.
- **Single Page Application (SPA):** The app utilizes a hash router for a seamless multi-view experience without requiring page reloads.
- **Modern UI Design:** A clean and functional design focused on usability and aesthetics, featuring a consistent green-themed color palette.

## Technologies Used
- **HTML:** Structure of the application.
- **CSS:** Styling and theming (green color palette, clean typography).
- **JavaScript:** Application logic, including dynamic data rendering and user interaction handling.

## License
This project is licensed under the MIT License. Feel free to use, modify, and distribute as needed.

---

Thank you for using the Insight Hub platform. If you encounter any issues or have ideas for new features, feel free to submit an issue or a pull request!