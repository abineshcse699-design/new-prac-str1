import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { DeleteButtonComponent } from '../../lib/atoms/delete-button.component/delete-button.component';

const meta: Meta<DeleteButtonComponent> = {
  title: 'Atoms/Delete Button',
  component: DeleteButtonComponent,
  decorators: [
    moduleMetadata({
      imports: [DeleteButtonComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Icon-only delete button atom.

### Usage
\`\`\`html
<app-delete-button (clicked)="onDelete()"></app-delete-button>
\`\`\`

### Features
- Emits click event
- Uses Angular Material icon button
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<DeleteButtonComponent>;

export const Default: Story = {};

export const InContainer: Story = {
  render: () => ({
    template: `
      <div style="padding: 16px; background: #f5f5f5;">
        <app-delete-button></app-delete-button>
      </div>
    `,
  }),
};
