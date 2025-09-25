"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, MapPin, Trash2 } from "lucide-react";
import {
  getAddresses,
  addAddress,
  removeAddress,
} from "@/lib/services/addressService";
import { Address } from "@/types/address";

interface AddressManagerProps {
  selectedAddress: Address | null;
  setSelectedAddress: (address: Address | null) => void;
  onError: (message: string) => void;
}

export default function AddressManager({
  selectedAddress,
  setSelectedAddress,
  onError,
}: AddressManagerProps) {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, "_id">>({
    name: "",
    details: "",
    phone: "",
    city: "",
  });

  const fetchAddresses = useCallback(async () => {
    try {
      const data = await getAddresses();
      if (data.status === "success") {
        setAddresses(data.data);
        if (data.data.length > 0 && !selectedAddress) {
          setSelectedAddress(data.data[0]);
        }
      }
    } catch (err) {
      console.error("Error fetching addresses:", err);
    }
  }, [selectedAddress, setSelectedAddress]);

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newAddress.name ||
      !newAddress.details ||
      !newAddress.phone ||
      !newAddress.city
    ) {
      onError("Please fill all address fields");
      return;
    }

    try {
      setIsUpdating(true);
      const data = await addAddress(newAddress);
      if (data.status === "success") {
        await fetchAddresses();
        setNewAddress({ name: "", details: "", phone: "", city: "" });
        setShowAddressForm(false);
        onError("");
      }
    } catch (err: unknown) {
      console.error("Error adding address:", err);
      if (err instanceof Error) {
        onError(err.message);
      } else {
        onError("Failed to add address");
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemoveAddress = async (addressId: string) => {
    try {
      setIsUpdating(true);
      const data = await removeAddress(addressId);
      if (data.status === "success") {
        await fetchAddresses();
        if (selectedAddress?._id === addressId) {
          setSelectedAddress(
            addresses.find((addr) => addr._id !== addressId) || null
          );
        }
      }
    } catch (err: unknown) {
      console.error("Error removing address:", err);
      if (err instanceof Error) {
        onError(err.message);
      } else {
        onError("Failed to remove address");
      }
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Shipping Address</h3>
        <button
          onClick={() => setShowAddressForm(!showAddressForm)}
          className="text-green-600 hover:text-green-700 text-sm font-medium transition-colors"
          aria-label="Add new address"
        >
          <Plus className="w-4 h-4 inline mr-1" />
          Add New
        </button>
      </div>

      {/* Address list */}
      {addresses.length > 0 && (
        <div className="space-y-3 mb-4">
          {addresses.map((address) => (
            <div
              key={address._id}
              className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-sm ${
                selectedAddress?._id === address._id
                  ? "border-green-500 bg-green-50 shadow-sm"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => setSelectedAddress(address)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedAddress(address);
                }
              }}
              aria-label={`Select address: ${address.name}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="font-medium text-gray-900">
                      {address.name}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {address.details}
                  </p>
                  <p className="text-sm text-gray-600">
                    {address.city} • {address.phone}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveAddress(address._id);
                  }}
                  className="text-red-500 hover:text-red-700 p-1 transition-colors"
                  disabled={isUpdating}
                  aria-label={`Delete address: ${address.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form */}
      {showAddressForm && (
        <form onSubmit={handleAddAddress} className="space-y-3 border-t pt-4">
          <input
            type="text"
            placeholder="Address Name"
            value={newAddress.name}
            onChange={(e) =>
              setNewAddress({ ...newAddress, name: e.target.value })
            }
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800 placeholder-gray-500"
            required
          />
          <input
            type="text"
            placeholder="Address Details"
            value={newAddress.details}
            onChange={(e) =>
              setNewAddress({ ...newAddress, details: e.target.value })
            }
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800 placeholder-gray-500"
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={newAddress.phone}
            onChange={(e) =>
              setNewAddress({ ...newAddress, phone: e.target.value })
            }
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800 placeholder-gray-500"
            required
          />
          <input
            type="text"
            placeholder="City"
            value={newAddress.city}
            onChange={(e) =>
              setNewAddress({ ...newAddress, city: e.target.value })
            }
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800 placeholder-gray-500"
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isUpdating}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUpdating ? "Adding..." : "Add Address"}
            </button>
            <button
              type="button"
              onClick={() => setShowAddressForm(false)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Empty state */}
      {addresses.length === 0 && !showAddressForm && (
        <p className="text-gray-500 text-sm text-center py-4">
          No addresses found. Add one to proceed with checkout.
        </p>
      )}
    </div>
  );
}
