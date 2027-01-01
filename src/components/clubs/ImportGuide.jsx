// Internal Components
import Card from '../Card'

// What myGrounds is, and how to get your games out of it
export default function ImportGuide() {
  return (
    <Card>
      <div className="club-import-about">
        <div className="club-import-logo">⚽</div>
        <div className="club-import-intro">
          <p className="club-import-name">myGrounds - by Andrew Brook</p>
          <p className="club-import-description">
            myGrounds is a mobile app for tracking football grounds you've visited. To import your data into DanOS, export from the
            app and paste it here.
          </p>
        </div>
      </div>
      <div className="club-import-steps">
        <p className="club-import-steps-heading">How to export from myGrounds:</p>
        <ol>
          <li>Open the <strong>myGrounds</strong> app on your phone</li>
          <li>Go to <strong>Settings</strong> or your <strong>Profile</strong></li>
          <li>Look for <strong>Export</strong> or <strong>Share data</strong> - this may produce a CSV or plain text list</li>
          <li>Share/copy the export and paste it into the box below</li>
        </ol>
        <p className="club-import-tip">
          💡 If the app only lets you share a plain list of grounds (one per line), that works too - paste it and DanOS will match
          each ground to your team list.
        </p>
      </div>
    </Card>
  )
}
