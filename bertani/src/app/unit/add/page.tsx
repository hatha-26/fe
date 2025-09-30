"use client";
import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Switch } from "@/components/ui/switch"; // Ensure this import path is correct
import { Label } from "@/components/ui/label"; // Ensure this import path is correct
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

// Define the Unit type
type Unit = {
  id?: number; // Optional as it might be generated on creation
  name: string;
  unitId: string;
  description: string | null; // Allow null for optional description
  display_humidity: boolean;
  display_temperature: boolean;
  display_light: boolean;
  display_soilMoisture: boolean;
  top_range_humidity: number | null;
  top_range_temperature: number | null;
  top_range_light: number | null;
  top_range_soilMoisture: number | null;
  bottom_range_humidity: number | null;
  bottom_range_temperature: number | null;
  bottom_range_light: number | null;
  bottom_range_soilMoisture: number | null;
};

// Yup validation schema
const validationSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters")
    .max(25, "Name must be at most 25 characters"),
  unitId: Yup.string()
    .required("Unit ID is required")
    .min(3, "Unit ID must be at least 3 characters"),
  description: Yup.string().required("Description is required"),
  display_humidity: Yup.boolean(),
  display_temperature: Yup.boolean(),
  display_light: Yup.boolean(),
  display_soilMoisture: Yup.boolean(),

  // Validation for humidity ranges
  top_range_humidity: Yup.number()
    .optional()
    .nullable() // Allows null values
    .min(0, "Top humidity must be at least 0")
    .max(100, "Top humidity must be at most 100")
    .test(
      "top-humidity-range",
      "Top humidity must be >= bottom humidity",
      function (value) {
        const { bottom_range_humidity, display_humidity } = this.parent;
        if (!display_humidity) return true; // Pass if display is off

        // Ensure both values are actual numbers before comparison
        if (typeof value === "number" && !!bottom_range_humidity) {
          return value >= bottom_range_humidity;
        }

        return true; // Pass if display is off, or if both are null, or if only one is null but not required.
      }
    ),
  bottom_range_humidity: Yup.number()
    .optional()
    .nullable()
    .min(0, "Bottom humidity must be at least 0")
    .max(100, "Bottom humidity must be at most 100")
    .test(
      "bottom-humidity-range",
      "Bottom humidity must be <= top humidity",
      function (value) {
        const { top_range_humidity, display_humidity } = this.parent;
        if (!display_humidity) return true; // Pass if display is off

        // Ensure both values are actual numbers before comparison
        if (typeof value === "number" && !!top_range_humidity) {
          return value <= top_range_humidity;
        }

        return true;
      }
    ),

  // Validation for temperature ranges
  top_range_temperature: Yup.number()
    .optional()
    .nullable()
    .test(
      "top-temp-range",
      "Top temperature must be >= bottom temperature",
      function (value) {
        const { bottom_range_temperature, display_temperature } = this.parent;
        if (!display_temperature) return true;

        if (typeof value === "number" && !!bottom_range_temperature) {
          return value >= bottom_range_temperature;
        }
        return true;
      }
    ),
  bottom_range_temperature: Yup.number()
    .optional()
    .nullable()
    .test(
      "bottom-temp-range",
      "Bottom temperature must be <= top temperature",
      function (value) {
        const { top_range_temperature, display_temperature } = this.parent;
        if (!display_temperature) return true;

        if (typeof value === "number" && !!top_range_temperature) {
          return value <= top_range_temperature;
        }

        return true;
      }
    ),

  // Validation for light ranges
  top_range_light: Yup.number()
    .optional()
    .nullable()
    .test(
      "top-light-range",
      "Top light must be >= bottom light",
      function (value) {
        const { bottom_range_light, display_light } = this.parent;
        if (!display_light) return true;

        if (typeof value === "number" && !!bottom_range_light) {
          return value >= bottom_range_light;
        }
        return true;
      }
    ),
  bottom_range_light: Yup.number()
    .optional()
    .nullable()
    .test(
      "bottom-light-range",
      "Bottom light must be <= top light",
      function (value) {
        const { top_range_light, display_light } = this.parent;
        if (!display_light) return true;

        if (typeof value === "number" && !!top_range_light) {
          return value <= top_range_light;
        }
        return true;
      }
    ),

  // Validation for soil moisture ranges
  top_range_soilMoisture: Yup.number()
    .optional()
    .nullable()
    .test(
      "top-soil-moisture-range",
      "Top soil moisture must be >= bottom soil moisture",
      function (value) {
        const { bottom_range_soilMoisture, display_soilMoisture } = this.parent;
        if (!display_soilMoisture) return true;

        if (typeof value === "number" && !!bottom_range_soilMoisture) {
          return value >= bottom_range_soilMoisture;
        }
        return true;
      }
    ),
  bottom_range_soilMoisture: Yup.number()
    .optional()
    .nullable()
    .test(
      "bottom-soil-moisture-range",
      "Bottom soil moisture must be <= top soil moisture",
      function (value) {
        const { top_range_soilMoisture, display_soilMoisture } = this.parent;
        if (!display_soilMoisture) return true;

        if (typeof value === "number" && !!top_range_soilMoisture) {
          return value <= top_range_soilMoisture;
        }
        return true;
      }
    ),
});

const AddUnitPage: React.FC = () => {
  const router = useRouter();
  const formik = useFormik<Unit>({
    initialValues: {
      name: "",
      unitId: "",
      description: null,
      display_humidity: false,
      display_temperature: false,
      display_light: false,
      display_soilMoisture: false,
      top_range_humidity: null,
      top_range_temperature: null,
      top_range_light: null,
      top_range_soilMoisture: null,
      bottom_range_humidity: null,
      bottom_range_temperature: null,
      bottom_range_light: null,
      bottom_range_soilMoisture: null,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // In a real application, you would send this data to an API
      console.log("Form submitted with values:", values);
      // Replaced alert with console.log as per instructions. Use a custom modal or toast notification in production.
      console.log("Unit added successfully! Check console for details.");
    },
  });

  // Effect to reset range values when display checkboxes are unchecked
  useEffect(() => {
    if (!formik.values.display_humidity) {
      formik.setFieldValue("top_range_humidity", null);
      formik.setFieldValue("bottom_range_humidity", null);
    }
    if (!formik.values.display_temperature) {
      formik.setFieldValue("top_range_temperature", null);
      formik.setFieldValue("bottom_range_temperature", null);
    }
    if (!formik.values.display_light) {
      formik.setFieldValue("top_range_light", null);
      formik.setFieldValue("bottom_range_light", null);
    }
    if (!formik.values.display_soilMoisture) {
      formik.setFieldValue("top_range_soilMoisture", null);
      formik.setFieldValue("bottom_range_soilMoisture", null);
    }
  }, [
    formik.values.display_humidity,
    formik.values.display_temperature,
    formik.values.display_light,
    formik.values.display_soilMoisture,
    formik.setFieldValue, // Include setFieldValue in dependencies
  ]);

  const renderRangeInputs = (
    displayFlag: boolean,
    fieldName: keyof Unit, // e.g., 'top_range_humidity'
    bottomFieldName: keyof Unit, // e.g., 'bottom_range_humidity'
    Label: string
  ) => {
    if (!displayFlag) return null;

    return (
      <div className="mb-4 p-4 border border-gray-200 rounded-md bg-gray-50">
        <h4 className="font-semibold mb-2 text-md text-gray-700">
          {Label} Ranges
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p
              className="block text-sm font-medium text-gray-700"
            >
              Top {Label}
            </p>
            <div className="flex">
              <Input
                type="number"
                id={String(fieldName)}
                name={String(fieldName)}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                // Explicitly assert type to resolve potential TypeScript errors
                value={(formik.values[fieldName] ?? "") as string | number}
                className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              {formik.values[fieldName] !== null && (
                <Button
                  type="button"
                  onClick={() => formik.setFieldValue(fieldName, null)}
                  className="ml-2 bg-red-500 text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 rounded-md px-3 py-2 text-sm"
                >
                  Clear
                </Button>
              )}
            </div>
            {formik.touched[fieldName] && formik.errors[fieldName] ? (
              <div className="text-red-600 text-xs mt-1">
                {String(formik.errors[fieldName])}
              </div>
            ) : null}
          </div>
          <div>
            <p
              className="block text-sm font-medium text-gray-700"
            >
              Bottom {Label}
            </p>
            <div className="flex">
              <Input
                type="number"
                id={String(bottomFieldName)}
                name={String(bottomFieldName)}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                // Explicitly assert type to resolve potential TypeScript errors
                value={
                  (formik.values[bottomFieldName] ?? "") as string | number
                }
                className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              {formik.values[bottomFieldName] !== null && (
                <Button
                  type="button"
                  onClick={() => formik.setFieldValue(bottomFieldName, null)}
                  className="ml-2 bg-red-500 text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 rounded-md px-3 py-2 text-sm"
                >
                  Clear
                </Button>
              )}
            </div>
            {formik.touched[bottomFieldName] &&
            formik.errors[bottomFieldName] ? (
              <div className="text-red-600 text-xs mt-1">
                {String(formik.errors[bottomFieldName])}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Add New Unit
        </h2>
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          {/* General Unit Information */}
          <div>
            <Label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Unit Name
            </Label>
            <input
              type="text"
              id="name"
              name="name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {formik.touched.name && formik.errors.name ? (
              <div className="text-red-600 text-xs mt-1">
                {formik.errors.name}
              </div>
            ) : null}
          </div>

          <div>
            <Label
              htmlFor="unitId"
              className="block text-sm font-medium text-gray-700"
            >
              Unit ID
            </Label>
            <input
              type="text"
              id="unitId"
              name="unitId"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.unitId}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {formik.touched.unitId && formik.errors.unitId ? (
              <div className="text-red-600 text-xs mt-1">
                {formik.errors.unitId}
              </div>
            ) : null}
          </div>

          {/* Display Checkboxes (now Switches) */}
          <div className="grid grid-cols-1 gap-4">
            {/* Changed to a single column grid for switches */}
            <div className="flex items-center justify-between border-b pb-2">
              <Label
                htmlFor="display_humidity"
                className="text-sm font-medium text-gray-700"
              >
                Humidity
              </Label>
              <Switch
                id="display_humidity"
                name="display_humidity"
                checked={formik.values.display_humidity}
                onCheckedChange={(checked) =>
                  formik.setFieldValue("display_humidity", checked)
                }
                onBlur={formik.handleBlur}
              />
            </div>
            {renderRangeInputs(
              formik.values.display_humidity,
              "top_range_humidity",
              "bottom_range_humidity",
              "Humidity"
            )}
            <div className="flex items-center justify-between border-b pb-2">
              <Label
                htmlFor="display_temperature"
                className="text-sm font-medium text-gray-700"
              >
                Temperature
              </Label>
              <Switch
                id="display_temperature"
                name="display_temperature"
                checked={formik.values.display_temperature}
                onCheckedChange={(checked) =>
                  formik.setFieldValue("display_temperature", checked)
                }
                onBlur={formik.handleBlur}
              />
            </div>
            {renderRangeInputs(
              formik.values.display_temperature,
              "top_range_temperature",
              "bottom_range_temperature",
              "Temperature"
            )}
            <div className="flex items-center justify-between border-b pb-2">
              <Label
                htmlFor="display_light"
                className="text-sm font-medium text-gray-700"
              >
                Light
              </Label>
              <Switch
                id="display_light"
                name="display_light"
                checked={formik.values.display_light}
                onCheckedChange={(checked) =>
                  formik.setFieldValue("display_light", checked)
                }
                onBlur={formik.handleBlur}
              />
            </div>
            {renderRangeInputs(
              formik.values.display_light,
              "top_range_light",
              "bottom_range_light",
              "Light"
            )}
            <div className="flex items-center justify-between">
              {/* No bottom border for the last one */}
              <Label
                htmlFor="display_soilMoisture"
                className="text-sm font-medium text-gray-700"
              >
                Soil Moisture
              </Label>
              <Switch
                id="display_soilMoisture"
                name="display_soilMoisture"
                checked={formik.values.display_soilMoisture}
                onCheckedChange={(checked) =>
                  formik.setFieldValue("display_soilMoisture", checked)
                }
                onBlur={formik.handleBlur}
              />
            </div>
            {renderRangeInputs(
              formik.values.display_soilMoisture,
              "top_range_soilMoisture",
              "bottom_range_soilMoisture",
              "Soil Moisture"
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-between mt-6">
            <Button
              type="button"
              className="hover:cursor-pointer inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150 ease-in-out"
              onClick={() => {
                formik.resetForm();
                router.push("/units");
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="hover:cursor-pointer inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
              disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
            >
              Add Unit
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUnitPage;
