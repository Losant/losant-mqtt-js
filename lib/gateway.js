import util      from 'util';
import Device    from './device.js';
import Peripheral from './peripheral.js';
import Debug     from 'debug';

const debug = Debug('losant:gateway');

/**
 * Gateway constructor.
 * @param {Object} options - options to pass to the device class such as id, key and secret
 * @return {undefined} undefined
 */
const Gateway = function(options) {
  Device.call(this, options);

  this.peripherals = {};
};

util.inherits(Gateway, Device);

Gateway.prototype.addPeripheral = function(deviceId) {

  if (this.peripherals[deviceId]) {
    return this.peripherals[deviceId];
  }

  debug(`Adding peripheral to gateway: ${deviceId}`);
  const peripheral = new Peripheral({ id: deviceId, mqtt: this.mqtt, gateway: this });
  this.peripherals[deviceId] = peripheral;

  return peripheral;
};

export default Gateway;
