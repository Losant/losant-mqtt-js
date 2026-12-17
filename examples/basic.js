/**
 * Basic example of connecting to the Losant platform.
 *
 */

/* eslint no-console: "off" */

import { Device } from 'losant-mqtt'; // eslint-disable-line import/no-unresolved

// Construct a device instance.
const device = new Device({
  id: 'my-device-id',
  key: 'my-access-key',
  secret: 'my-access-secret'
});

// Connect device to Losant.
device.connect();


// Attach event listener for commands.
device.on('command', function(command) {
  console.log(command.name);
  console.log(command.payload);
});

// Once a second, report state to Losant.
setInterval(function() {

  // Report state to Losant.
  if (device.isConnected()) {
    device.sendState({ key: 'value' });
  }

}, 1000);
