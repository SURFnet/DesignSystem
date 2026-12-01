'use client';

import * as React from 'react';
import { Combobox as ComboboxPrimitive } from '@base-ui/react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group';
import { CaretDownIcon, XIcon, CheckIcon } from '@phosphor-icons/react';

import styles from './combobox.module.css';
import { useMicrocopy } from '@/lib/microcopy';

const ComboboxListboxIdContext = React.createContext<string | undefined>(undefined);

// Typed as Base UI's Root so it keeps its generic signature
const Combobox: typeof ComboboxPrimitive.Root = function Combobox(props) {
  const listboxId = React.useId();

  return (
    <ComboboxListboxIdContext.Provider value={listboxId}>
      <ComboboxPrimitive.Root {...props} />
    </ComboboxListboxIdContext.Provider>
  );
};

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxTrigger({
  className,
  children,
  'aria-controls': ariaControlsProp,
  'aria-label': ariaLabelProp,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  const texts = useMicrocopy();
  const ariaLabel = ariaLabelProp ?? texts['combobox.open'];
  const listboxId = React.useContext(ComboboxListboxIdContext);

  return (
    <ComboboxPrimitive.Trigger
      aria-label={ariaLabel}
      aria-controls={ariaControlsProp ?? listboxId}
      data-slot="combobox-trigger"
      className={cn(styles.trigger, className)}
      {...props}
    >
      {children}
      <CaretDownIcon className={styles.triggerIcon} />
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxClear({
  className,
  'aria-label': ariaLabelProp,
  ...props
}: ComboboxPrimitive.Clear.Props) {
  const texts = useMicrocopy();
  const ariaLabel = ariaLabelProp ?? texts['combobox.clear'];
  return (
    <ComboboxPrimitive.Clear
      aria-label={ariaLabel}
      data-slot="combobox-clear"
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      className={cn(className)}
      {...props}
    >
      <XIcon className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  );
}

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  openLabel,
  clearLabel,
  ...props
}: ComboboxPrimitive.Input.Props & {
  showTrigger?: boolean;
  showClear?: boolean;
  /** Text a screen reader reads for the button that opens the list. Default: microcopy `combobox.open`. */
  openLabel?: string;
  /** Text a screen reader reads for the clear button. Default: microcopy `combobox.clear`. */
  clearLabel?: string;
}) {
  return (
    <InputGroup className={cn(styles.inputGroupWide, className)}>
      <ComboboxPrimitive.Input render={<InputGroupInput disabled={disabled} />} {...props} />
      <InputGroupAddon align="inline-end">
        {showTrigger && (
          <ComboboxTrigger
            data-slot="input-group-button"
            className={styles.comboboxTriggerButton}
            disabled={disabled}
            aria-label={openLabel}
            render={<InputGroupButton size="icon-xs" variant="ghost" disabled={disabled} />}
          />
        )}
        {showClear && <ComboboxClear disabled={disabled} aria-label={clearLabel} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
}

function ComboboxContent({
  className,
  side = 'bottom',
  sideOffset = 6,
  align = 'start',
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'
  >) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={styles.positioner}
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-chips={!!anchor}
          className={cn(styles.content, className)}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxList({ className, id, ...props }: ComboboxPrimitive.List.Props) {
  const listboxId = React.useContext(ComboboxListboxIdContext);

  return (
    <ComboboxPrimitive.List
      id={id ?? listboxId}
      data-slot="combobox-list"
      className={cn(styles.list, className)}
      {...props}
    />
  );
}

function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(styles.item, className)}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator render={<span className={styles.itemIndicator} />}>
        <CheckIcon className="pointer-events-none" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group data-slot="combobox-group" className={cn(className)} {...props} />
  );
}

function ComboboxLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(styles.label, className)}
      {...props}
    />
  );
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />;
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(styles.empty, className)}
      {...props}
    />
  );
}

function ComboboxSeparator({ className, ...props }: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn(styles.separator, className)}
      {...props}
    />
  );
}

function ComboboxChips({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> & ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(styles.chips, className)}
      {...props}
    />
  );
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  removeLabel: removeLabelProp,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean;
  /** Accessible name for the remove button. Include the chip's own label for screen reader clarity. */
  removeLabel?: string;
}) {
  const texts = useMicrocopy();
  const removeLabel = removeLabelProp ?? texts['combobox.chip-remove'];
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(styles.chip, className)}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          aria-label={removeLabel}
          render={<Button variant="ghost" size="icon-xs" />}
          className={styles.chipRemove}
          data-slot="combobox-chip-remove"
        >
          <XIcon className="pointer-events-none" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput({ className, ...props }: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn(styles.chipsInput, className)}
      {...props}
    />
  );
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
