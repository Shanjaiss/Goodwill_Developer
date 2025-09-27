import React from "react";
import { Input, Select, Checkbox, DatePicker, Form, Tooltip } from "antd";
import dayjs from "dayjs";

const { Option } = Select;

const ArrowInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  options = [],
  placeholder = "",
  initialValue,
  rules = [],
  extra,
  tooltip,
  placement = "top",
  dependencies = [],
  autoSize,
  readOnly,
  suffix,
  hidden,
}) => {
  const getInputComponent = () => {
    switch (type) {
      case "select":
        return (
          <Select
            value={value}
            onChange={(val) => onChange({ target: { name, value: val } })}
            placeholder={placeholder}
            disabled={readOnly}
          >
            {options.map((opt) => (
              <Option key={opt.value} value={opt.value}>
                {opt.label}
              </Option>
            ))}
          </Select>
        );

      case "checkbox":
        return (
          <Checkbox
            checked={value}
            onChange={(e) =>
              onChange({ target: { name, value: e.target.checked } })
            }
            disabled={readOnly}
          >
            {label}
          </Checkbox>
        );

      case "date":
        return (
          <DatePicker
            value={value ? dayjs(value) : null}
            onChange={(date, dateString) =>
              onChange({ target: { name, value: dateString } })
            }
            placeholder={placeholder}
            style={{ width: "100%" }}
            disabled={readOnly}
          />
        );

      case "password":
        return (
          <Input.Password
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            readOnly={readOnly}
          />
        );

      case "textarea":
        return (
          <Input.TextArea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            autoSize={autoSize}
            readOnly={readOnly}
          />
        );

      case "file":
        return (
          <Input
            name={name}
            type="file"
            onChange={(e) =>
              onChange({ target: { name, value: e.target.files[0] } })
            }
            disabled={readOnly}
            suffix={suffix}
          />
        );

      default:
        return (
          <Input
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            readOnly={readOnly}
            suffix={suffix}
          />
        );
    }
  };

  return (
    <Tooltip title={tooltip} placement={placement}>
      <Form.Item
        label={type !== "checkbox" ? label : ""}
        name={name}
        initialValue={initialValue}
        rules={rules}
        dependencies={dependencies}
        extra={extra}
        suffix={suffix}
        hidden={hidden}
      >
        {getInputComponent()}
      </Form.Item>
    </Tooltip>
  );
};

export default ArrowInput;
